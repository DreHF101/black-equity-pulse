
<?php
/**
 * Base class for data processors
 */
abstract class BCS_Base_Data_Processor {
    
    /**
     * Process data for a specific category
     *
     * @param array $data Raw data from API
     * @param string $subcategory Subcategory identifier
     * @return array Processed data
     */
    abstract public function process_data($data, $subcategory);
    
    /**
     * Process generic data
     */
    protected function process_generic_data($data) {
        // Generic data processing logic
        return array(
            'title' => 'Generic Data',
            'description' => 'Generic statistical data',
            'chart_type' => 'bar',
            'data' => $data
        );
    }
}
