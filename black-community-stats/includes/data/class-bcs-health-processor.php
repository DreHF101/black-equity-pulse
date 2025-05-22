
<?php
require_once plugin_dir_path(dirname(__FILE__)) . 'data/class-bcs-base-data-processor.php';

/**
 * Health data processor
 */
class BCS_Health_Processor extends BCS_Base_Data_Processor {
    
    /**
     * Process health data
     */
    public function process_data($data, $subcategory) {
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
}
