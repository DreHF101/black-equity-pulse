
<?php
require_once plugin_dir_path(dirname(__FILE__)) . 'data/class-bcs-base-data-processor.php';

/**
 * Income data processor
 */
class BCS_Income_Processor extends BCS_Base_Data_Processor {
    
    /**
     * Process income data
     */
    public function process_data($data, $subcategory) {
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
}
