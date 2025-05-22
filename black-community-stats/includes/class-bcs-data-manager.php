
<?php
/**
 * Handles storage and retrieval of statistical data
 */
class BCS_Data_Manager {

    /**
     * Data processors
     */
    private $processors = array();

    /**
     * Data storage instance
     */
    private $data_storage;
    
    /**
     * Constructor
     */
    public function __construct() {
        // Include required files
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-base-data-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-employment-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-housing-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-education-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-income-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-crime-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-health-processor.php';
        require_once plugin_dir_path(__FILE__) . 'data/class-bcs-data-storage.php';
        
        // Initialize processors
        $this->processors['employment'] = new BCS_Employment_Processor();
        $this->processors['housing'] = new BCS_Housing_Processor();
        $this->processors['education'] = new BCS_Education_Processor();
        $this->processors['income'] = new BCS_Income_Processor();
        $this->processors['crime'] = new BCS_Crime_Processor();
        $this->processors['health'] = new BCS_Health_Processor();
        
        // Initialize data storage
        $this->data_storage = new BCS_Data_Storage();
    }

    /**
     * Process and store API data
     */
    public function process_and_store_data($data, $category, $subcategory) {
        if (empty($data)) {
            return new WP_Error('empty_data', __('No data to process', 'black-community-stats'));
        }
        
        // Process data based on the source and category
        $processed_data = $this->process_data_by_category($data, $category, $subcategory);
        
        if (is_wp_error($processed_data)) {
            return $processed_data;
        }
        
        // Store the processed data
        $result = $this->data_storage->store_stat_data($category, $subcategory, $processed_data);
        
        return $result;
    }
    
    /**
     * Process data based on its category and source
     */
    private function process_data_by_category($data, $category, $subcategory) {
        if (isset($this->processors[$category])) {
            return $this->processors[$category]->process_data($data, $subcategory);
        }
        
        // Generic processing for categories without a dedicated processor
        return array(
            'generic' => array(
                'title' => 'Generic Data',
                'description' => 'Generic statistical data',
                'chart_type' => 'bar',
                'data' => $data
            )
        );
    }

    /**
     * Get statistics data
     */
    public function get_stats($category = null, $subcategory = null, $year = null) {
        global $wpdb;
        $table_stats = $wpdb->prefix . 'bcs_statistics';
        
        $where_clauses = array();
        $where_values = array();
        
        // Build WHERE clause
        if ($category && $category !== 'all') {
            $where_clauses[] = 'category = %s';
            $where_values[] = $category;
        }
        
        if ($subcategory) {
            $where_clauses[] = 'subcategory = %s';
            $where_values[] = $subcategory;
        }
        
        // Construct the query
        $query = "SELECT * FROM $table_stats";
        
        if (!empty($where_clauses)) {
            $query .= ' WHERE ' . implode(' AND ', $where_clauses);
        }
        
        // Prepare and execute the query
        if (!empty($where_values)) {
            $query = $wpdb->prepare($query, $where_values);
        }
        
        $results = $wpdb->get_results($query);
        
        if (empty($results)) {
            return array();
        }
        
        // Process results
        $stats = array();
        foreach ($results as $row) {
            $stat_data = json_decode($row->stat_value, true);
            
            // If year filter is applied, filter the data
            if ($year && isset($stat_data['data']['labels']) && is_array($stat_data['data']['labels'])) {
                $year_index = array_search($year, $stat_data['data']['labels']);
                
                if ($year_index !== false) {
                    // Filter data to just this year
                    foreach ($stat_data['data']['datasets'] as &$dataset) {
                        if (isset($dataset['data'][$year_index])) {
                            $dataset['data'] = array($dataset['data'][$year_index]);
                        }
                    }
                    $stat_data['data']['labels'] = array($stat_data['data']['labels'][$year_index]);
                }
            }
            
            $stats[$row->category][$row->subcategory][$row->stat_key] = array(
                'id' => $row->id,
                'title' => $stat_data['title'],
                'description' => $stat_data['description'],
                'chart_type' => $row->chart_type,
                'data' => $stat_data['data'],
                'last_updated' => $row->last_updated
            );
        }
        
        return $stats;
    }

    /**
     * Get historical data for a statistic
     */
    public function get_historical_data($stat_id) {
        return $this->data_storage->get_historical_data($stat_id);
    }

    /**
     * Export statistics data as CSV
     */
    public function export_as_csv($category = null, $subcategory = null) {
        $stats = $this->get_stats($category, $subcategory);
        return $this->data_storage->export_as_csv($category, $subcategory, $stats);
    }
}
