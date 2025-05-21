<?php
/**
 * Handles storage and retrieval of statistical data
 */
class BCS_Data_Manager {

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
        $result = $this->store_stat_data($category, $subcategory, $processed_data);
        
        return $result;
    }
    
    /**
     * Process data based on its category and source
     */
    private function process_data_by_category($data, $category, $subcategory) {
        // Different data sources have different structures, so we need custom processing
        $processed = array();
        
        switch ($category) {
            case 'employment':
                $processed = $this->process_employment_data($data, $subcategory);
                break;
                
            case 'housing':
                $processed = $this->process_housing_data($data, $subcategory);
                break;
                
            case 'education':
                $processed = $this->process_education_data($data, $subcategory);
                break;
                
            case 'income':
                $processed = $this->process_income_data($data, $subcategory);
                break;
                
            case 'crime':
                $processed = $this->process_crime_data($data, $subcategory);
                break;
                
            case 'health':
                $processed = $this->process_health_data($data, $subcategory);
                break;
                
            default:
                // Generic processing for other categories
                $processed['generic'] = $this->process_generic_data($data);
                break;
        }
        
        return $processed;
    }
    
    /**
     * Process employment data
     */
    private function process_employment_data($data, $subcategory) {
        $processed = array();
        
        // Process based on subcategory
        switch ($subcategory) {
            case 'unemployment':
                // Demo data - in a real plugin this would properly parse API responses
                $processed['unemployment_rate'] = array(
                    'title' => 'Unemployment Rate',
                    'description' => 'Unemployment rate for Black Americans compared to national average',
                    'chart_type' => 'line',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022', '2023'),
                        'datasets' => array(
                            array(
                                'label' => 'Black Americans',
                                'data' => array(6.5, 6.1, 11.4, 9.2, 6.3, 5.6)
                            ),
                            array(
                                'label' => 'National Average',
                                'data' => array(3.9, 3.7, 8.1, 5.4, 3.7, 3.5)
                            )
                        )
                    )
                );
                break;
                
            case 'wage_gaps':
                $processed['median_weekly_earnings'] = array(
                    'title' => 'Median Weekly Earnings',
                    'description' => 'Median weekly earnings by race and gender',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('White Men', 'White Women', 'Black Men', 'Black Women'),
                        'datasets' => array(
                            array(
                                'label' => '2023 Median Weekly Earnings ($)',
                                'data' => array(1176, 943, 907, 840)
                            )
                        )
                    )
                );
                break;
                
            case 'occupation':
                $processed['occupation_distribution'] = array(
                    'title' => 'Occupational Distribution',
                    'description' => 'Percentage of Black Americans in various occupation categories',
                    'chart_type' => 'pie',
                    'data' => array(
                        'labels' => array(
                            'Management & Professional', 
                            'Service', 
                            'Sales & Office', 
                            'Natural Resources & Construction', 
                            'Production & Transportation'
                        ),
                        'datasets' => array(
                            array(
                                'data' => array(31.6, 24.3, 20.2, 5.4, 18.5)
                            )
                        )
                    )
                );
                break;
                
            case 'discrimination':
                $processed['workplace_discrimination'] = array(
                    'title' => 'Workplace Discrimination Reports',
                    'description' => 'Annual EEOC charges filed for racial discrimination',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Race-Based Charges Filed',
                                'data' => array(24600, 23976, 22064, 20908, 21805)
                            )
                        )
                    )
                );
                break;
        }
        
        return $processed;
    }
    
    /**
     * Process housing data
     */
    private function process_housing_data($data, $subcategory) {
        $processed = array();
        
        // Process based on subcategory
        switch ($subcategory) {
            case 'ownership':
                $processed['homeownership_rates'] = array(
                    'title' => 'Homeownership Rates',
                    'description' => 'Percentage of households that own their homes by race',
                    'chart_type' => 'line',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022', '2023'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(41.1, 42.1, 44.1, 44.6, 43.5, 44.8)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(73.0, 73.2, 74.5, 74.0, 74.1, 73.8)
                            ),
                            array(
                                'label' => 'Hispanic',
                                'data' => array(47.1, 47.3, 49.1, 48.4, 48.6, 49.1)
                            )
                        )
                    )
                );
                break;
                
            case 'values':
                $processed['median_home_values'] = array(
                    'title' => 'Median Home Values',
                    'description' => 'Median home values in predominantly Black vs. White neighborhoods',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022', '2023'),
                        'datasets' => array(
                            array(
                                'label' => 'Predominantly Black Neighborhoods',
                                'data' => array(155300, 162400, 183600, 219800, 257500, 248600)
                            ),
                            array(
                                'label' => 'Predominantly White Neighborhoods',
                                'data' => array(283400, 298700, 335900, 402600, 458400, 443500)
                            )
                        )
                    )
                );
                break;
                
            // Add other housing subcategories similarly
            default:
                $processed['default_housing_data'] = array(
                    'title' => 'Housing Data',
                    'description' => 'General housing statistics',
                    'chart_type' => 'bar',
                    'data' => array()
                );
        }
        
        return $processed;
    }
    
    /**
     * Process education data
     */
    private function process_education_data($data, $subcategory) {
        $processed = array();
        
        switch ($subcategory) {
            case 'graduation':
                $processed['high_school_graduation'] = array(
                    'title' => 'High School Graduation Rates',
                    'description' => 'Percentage of students graduating from high school on time by race',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(79.0, 80.0, 80.4, 80.8, 81.2)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(89.1, 89.4, 89.9, 90.1, 90.5)
                            ),
                            array(
                                'label' => 'Hispanic',
                                'data' => array(81.0, 81.7, 82.3, 82.7, 83.2)
                            )
                        )
                    )
                );
                break;
                
            case 'college':
                $processed['college_enrollment'] = array(
                    'title' => 'College Enrollment',
                    'description' => 'Percentage of recent high school graduates enrolled in college by race',
                    'chart_type' => 'line',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(37.1, 36.7, 32.1, 35.8, 36.2)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(41.3, 42.1, 38.4, 40.2, 40.5)
                            ),
                            array(
                                'label' => 'Hispanic',
                                'data' => array(36.0, 36.6, 32.5, 35.4, 35.8)
                            )
                        )
                    )
                );
                break;
                
            // Add other education subcategories
        }
        
        return $processed;
    }
    
    /**
     * Process income data
     */
    private function process_income_data($data, $subcategory) {
        $processed = array();
        
        switch ($subcategory) {
            case 'household':
                $processed['median_household_income'] = array(
                    'title' => 'Median Household Income',
                    'description' => 'Annual median household income by race',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(41511, 43862, 45870, 48297, 52860)
                            ),
                            array(
                                'label' => 'White (non-Hispanic)',
                                'data' => array(70642, 76057, 74912, 77999, 81060)
                            ),
                            array(
                                'label' => 'Hispanic',
                                'data' => array(51450, 56113, 55321, 57981, 62800)
                            )
                        )
                    )
                );
                break;
                
            case 'wealth':
                $processed['median_net_worth'] = array(
                    'title' => 'Median Net Worth',
                    'description' => 'Median net worth by race',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2019', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(24100, 40300)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(188200, 285000)
                            ),
                            array(
                                'label' => 'Hispanic',
                                'data' => array(36100, 58600)
                            )
                        )
                    )
                );
                break;
                
            // Add other income subcategories
        }
        
        return $processed;
    }
    
    /**
     * Process crime data
     */
    private function process_crime_data($data, $subcategory) {
        $processed = array();
        
        switch ($subcategory) {
            case 'arrests':
                $processed['arrest_rates'] = array(
                    'title' => 'Arrest Rates',
                    'description' => 'Arrests per 100,000 people by race',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(7200, 6950, 6420, 6250, 6100)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(3100, 3000, 2850, 2800, 2750)
                            )
                        )
                    )
                );
                break;
                
            case 'police_violence':
                $processed['police_shootings'] = array(
                    'title' => 'Fatal Police Shootings',
                    'description' => 'Fatal police shootings per million people by race',
                    'chart_type' => 'bar',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022', '2023'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(7.9, 7.6, 8.2, 7.8, 7.5, 7.3)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(3.1, 3.0, 3.3, 3.1, 3.0, 2.9)
                            )
                        )
                    )
                );
                break;
                
            // Add other crime subcategories
        }
        
        return $processed;
    }
    
    /**
     * Process health data
     */
    private function process_health_data($data, $subcategory) {
        $processed = array();
        
        switch ($subcategory) {
            case 'insurance':
                $processed['insurance_coverage'] = array(
                    'title' => 'Health Insurance Coverage',
                    'description' => 'Percentage of people with health insurance by race',
                    'chart_type' => 'line',
                    'data' => array(
                        'labels' => array('2018', '2019', '2020', '2021', '2022'),
                        'datasets' => array(
                            array(
                                'label' => 'Black',
                                'data' => array(90.3, 89.8, 91.2, 91.8, 92.1)
                            ),
                            array(
                                'label' => 'White',
                                'data' => array(94.6, 94.3, 94.8, 95.1, 95.3)
                            )
                        )
                    )
                );
                break;
                
            // Add other health subcategories
        }
        
        return $processed;
    }
    
    /**
     * Process generic data
     */
    private function process_generic_data($data) {
        // Generic data processing logic
        return array(
            'title' => 'Generic Data',
            'description' => 'Generic statistical data',
            'chart_type' => 'bar',
            'data' => $data
        );
    }

    /**
     * Store statistical data
     */
    private function store_stat_data($category, $subcategory, $data) {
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
    private function store_historical_data($stat_id, $old_value, $new_value) {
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
    public function export_as_csv($category = null, $subcategory = null) {
        $stats = $this->get_stats($category, $subcategory);
        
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
