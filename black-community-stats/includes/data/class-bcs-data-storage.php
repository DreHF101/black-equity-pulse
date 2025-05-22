<?php
/**
 * Handles data storage operations
 */
class BCS_Data_Storage {
    
    /**
     * Store statistical data
     */
    public function store_stat_data($category, $subcategory, $data) {
        global $wpdb;
        $table_stats = $wpdb->prefix . 'bcs_statistics';
        $table_history = $wpdb->prefix . 'bcs_history';
        
        $stored_count = 0;
        $errors = array();
        
        foreach ($data as $key => $stat) {
            // First, check if this stat already exists
            $existing = $wpdb->get_row(
                $wpdb->prepare(
                    "SELECT id, stat_value FROM $table_stats 
                    WHERE category = %s AND subcategory = %s AND stat_key = %s",
                    $category,
                    $subcategory,
                    $key
                )
            );
            
            $stat_json = json_encode($stat);
            
            if ($existing) {
                // Update existing record
                $update_result = $wpdb->update(
                    $table_stats,
                    array(
                        'stat_value' => $stat_json,
                        'chart_type' => $stat['chart_type'],
                        'last_updated' => current_time('mysql')
                    ),
                    array('id' => $existing->id)
                );
                
                if ($update_result !== false) {
                    $stored_count++;
                    
                    // Store historical data
                    $this->store_historical_data($existing->id, $existing->stat_value, $stat_json);
                } else {
                    $errors[] = "Failed to update $key: " . $wpdb->last_error;
                }
            } else {
                // Insert new record
                $insert_result = $wpdb->insert(
                    $table_stats,
                    array(
                        'category' => $category,
                        'subcategory' => $subcategory,
                        'stat_key' => $key,
                        'stat_value' => $stat_json,
                        'chart_type' => $stat['chart_type'],
                        'last_updated' => current_time('mysql')
                    )
                );
                
                if ($insert_result) {
                    $stored_count++;
                } else {
                    $errors[] = "Failed to insert $key: " . $wpdb->last_error;
                }
            }
        }
        
        if (!empty($errors)) {
            return new WP_Error(
                'storage_error',
                __('Some statistics failed to be stored', 'black-community-stats'),
                $errors
            );
        }
        
        return array(
            'stored' => $stored_count
        );
    }
    
    /**
     * Store historical data for trend analysis
     */
    public function store_historical_data($stat_id, $old_value, $new_value) {
        global $wpdb;
        $table_history = $wpdb->prefix . 'bcs_history';
        
        // Get settings to determine how long to keep history
        $options = get_option('bcs_settings', array());
        $keep_years = isset($options['historical_data_years']) ? (int)$options['historical_data_years'] : 5;
        
        // Store the old value in history
        $wpdb->insert(
            $table_history,
            array(
                'stat_id' => $stat_id,
                'stat_value' => $old_value,
                'timestamp' => current_time('mysql', true)
            )
        );
        
        // Clean up old history records beyond the keep_years setting
        if ($keep_years > 0) {
            $cutoff_date = date('Y-m-d H:i:s', strtotime("-$keep_years years"));
            
            $wpdb->query(
                $wpdb->prepare(
                    "DELETE FROM $table_history WHERE timestamp < %s",
                    $cutoff_date
                )
            );
        }
    }

    /**
     * Get historical data for a statistic
     */
    public function get_historical_data($stat_id) {
        global $wpdb;
        $table_history = $wpdb->prefix . 'bcs_history';
        
        $results = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM $table_history 
                WHERE stat_id = %d
                ORDER BY timestamp DESC",
                $stat_id
            )
        );
        
        if (empty($results)) {
            return array();
        }
        
        $history = array();
        foreach ($results as $row) {
            $history[] = array(
                'timestamp' => $row->timestamp,
                'data' => json_decode($row->stat_value, true)
            );
        }
        
        return $history;
    }

    /**
     * Export statistics data as CSV
     */
    public function export_as_csv($category = null, $subcategory = null, $stats) {
        if (empty($stats)) {
            return new WP_Error(
                'no_data',
                __('No data available to export', 'black-community-stats')
            );
        }
        
        // Generate a unique filename
        $upload_dir = wp_upload_dir();
        $filename = 'bcs-export-' . date('Y-m-d-H-i-s') . '.csv';
        $filepath = $upload_dir['basedir'] . '/bcs-exports/' . $filename;
        
        // Open file for writing
        $file = fopen($filepath, 'w');
        
        // Write header row
        fputcsv($file, array(
            'Category',
            'Subcategory',
            'Statistic',
            'Title',
            'Description',
            'Chart Type',
            'Data',
            'Last Updated'
        ));
        
        // Write data rows
        foreach ($stats as $cat => $subcats) {
            foreach ($subcats as $subcat => $items) {
                foreach ($items as $key => $stat) {
                    fputcsv($file, array(
                        $cat,
                        $subcat,
                        $key,
                        $stat['title'],
                        $stat['description'],
                        $stat['chart_type'],
                        json_encode($stat['data']),
                        $stat['last_updated']
                    ));
                }
            }
        }
        
        fclose($file);
        
        return array(
            'file_url' => $upload_dir['baseurl'] . '/bcs-exports/' . $filename,
            'file_path' => $filepath
        );
    }
}
