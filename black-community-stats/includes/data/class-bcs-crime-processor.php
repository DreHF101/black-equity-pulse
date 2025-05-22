
<?php
require_once plugin_dir_path(dirname(__FILE__)) . 'data/class-bcs-base-data-processor.php';

/**
 * Crime data processor
 */
class BCS_Crime_Processor extends BCS_Base_Data_Processor {
    
    /**
     * Process crime data
     */
    public function process_data($data, $subcategory) {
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
}
