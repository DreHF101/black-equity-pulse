
<?php
/**
 * Handles API configuration and endpoint management
 */
class BCS_API_Config {
    
    /**
     * Register API endpoints configuration
     */
    public static function register_api_endpoints() {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        // Check if default configurations already exist
        $existing_count = $wpdb->get_var("SELECT COUNT(*) FROM $table_api_config");
        
        // Skip if configurations already exist
        if ($existing_count > 0) {
            return;
        }
        
        // Default API configurations
        $default_configs = self::get_default_api_configs();
        
        // Insert each configuration
        foreach ($default_configs as $config) {
            $wpdb->insert(
                $table_api_config,
                array(
                    'api_name' => $config['api_name'],
                    'endpoint' => $config['endpoint'],
                    'params' => json_encode($config['params']),
                    'category' => $config['category'],
                    'subcategory' => $config['subcategory'],
                    'enabled' => $config['enabled'],
                    'last_updated' => current_time('mysql')
                )
            );
        }
    }
    
    /**
     * Get default API configurations for all categories
     */
    private static function get_default_api_configs() {
        return array(
            // EDUCATION CATEGORY
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/qwi/sa',
                'params' => array(
                    'get' => 'Emp,EarnBeg,sEmp,sEarnBeg',
                    'for' => 'state:*',
                    'time' => '2021-Q1',
                    'industry' => '23',
                    'key' => '{API_KEY}'
                ),
                'category' => 'education',
                'subcategory' => 'graduation',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/qwi/sa',
                'params' => array(
                    'get' => 'Emp,EarnBeg,sEmp,sEarnBeg',
                    'for' => 'state:*',
                    'time' => '2021-Q1',
                    'industry' => '23',
                    'key' => '{API_KEY}'
                ),
                'category' => 'education',
                'subcategory' => 'attainment',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/qwi/sa',
                'params' => array(
                    'get' => 'Emp,EarnBeg,sEmp,sEarnBeg',
                    'for' => 'state:*',
                    'time' => '2021-Q1',
                    'industry' => '23',
                    'key' => '{API_KEY}'
                ),
                'category' => 'education',
                'subcategory' => 'achievement',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/qwi/sa',
                'params' => array(
                    'get' => 'Emp,EarnBeg,sEmp,sEarnBeg',
                    'for' => 'state:*',
                    'time' => '2021-Q1',
                    'industry' => '23',
                    'key' => '{API_KEY}'
                ),
                'category' => 'education',
                'subcategory' => 'funding',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/qwi/sa',
                'params' => array(
                    'get' => 'Emp,EarnBeg,sEmp,sEarnBeg',
                    'for' => 'state:*',
                    'time' => '2021-Q1',
                    'industry' => '23',
                    'key' => '{API_KEY}'
                ),
                'category' => 'education',
                'subcategory' => 'college',
                'enabled' => 1
            ),
            
            // EMPLOYMENT CATEGORY
            array(
                'api_name' => 'bls',
                'endpoint' => 'https://api.bls.gov/publicAPI/v2/timeseries/data/',
                'params' => array(
                    'seriesid' => 'LNU04000000',
                    'startyear' => '2020',
                    'endyear' => '2023',
                    'registrationkey' => '{API_KEY}'
                ),
                'category' => 'employment',
                'subcategory' => 'unemployment',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bls',
                'endpoint' => 'https://api.bls.gov/publicAPI/v2/timeseries/data/',
                'params' => array(
                    'seriesid' => 'LNU04000000',
                    'startyear' => '2020',
                    'endyear' => '2023',
                    'registrationkey' => '{API_KEY}'
                ),
                'category' => 'employment',
                'subcategory' => 'wage_gaps',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bls',
                'endpoint' => 'https://api.bls.gov/publicAPI/v2/timeseries/data/',
                'params' => array(
                    'seriesid' => 'LNU04000000',
                    'startyear' => '2020',
                    'endyear' => '2023',
                    'registrationkey' => '{API_KEY}'
                ),
                'category' => 'employment',
                'subcategory' => 'occupation',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bls',
                'endpoint' => 'https://api.bls.gov/publicAPI/v2/timeseries/data/',
                'params' => array(
                    'seriesid' => 'LNU04000000',
                    'startyear' => '2020',
                    'endyear' => '2023',
                    'registrationkey' => '{API_KEY}'
                ),
                'category' => 'employment',
                'subcategory' => 'discrimination',
                'enabled' => 1
            ),
            
            // HOUSING CATEGORY
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/eits/hmv',
                'params' => array(
                    'get' => 'cell_value,error,suppressed',
                    'time' => '2023',
                    'key' => '{API_KEY}'
                ),
                'category' => 'housing',
                'subcategory' => 'ownership',
                'enabled' => 1
            ),
            array(
                'api_name' => 'hud',
                'endpoint' => 'https://www.huduser.gov/hudapi/public/fmr/data/',
                'params' => array(
                    'year' => '2023',
                    'token' => '{API_KEY}'
                ),
                'category' => 'housing',
                'subcategory' => 'values',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/eits/hmv',
                'params' => array(
                    'get' => 'cell_value,error,suppressed',
                    'time' => '2023',
                    'key' => '{API_KEY}'
                ),
                'category' => 'housing',
                'subcategory' => 'segregation',
                'enabled' => 1
            ),
            array(
                'api_name' => 'hud',
                'endpoint' => 'https://www.huduser.gov/hudapi/public/fmr/data/',
                'params' => array(
                    'year' => '2023',
                    'token' => '{API_KEY}'
                ),
                'category' => 'housing',
                'subcategory' => 'discrimination',
                'enabled' => 1
            ),
            array(
                'api_name' => 'hud',
                'endpoint' => 'https://www.huduser.gov/hudapi/public/fmr/data/',
                'params' => array(
                    'year' => '2023',
                    'token' => '{API_KEY}'
                ),
                'category' => 'housing',
                'subcategory' => 'affordability',
                'enabled' => 1
            ),
            
            // CRIME/JUSTICE CATEGORY
            array(
                'api_name' => 'fbi',
                'endpoint' => 'https://api.usa.gov/crime/fbi/sapi/api/data/arrest/states/offense/race/',
                'params' => array(
                    'from' => '2018',
                    'to' => '2023',
                    'API_KEY' => '{API_KEY}'
                ),
                'category' => 'crime',
                'subcategory' => 'arrests',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bjs',
                'endpoint' => 'https://bjs.ojp.gov/api/v2/prisoners',
                'params' => array(
                    'from' => '2018',
                    'to' => '2023',
                    'apiKey' => '{API_KEY}'
                ),
                'category' => 'crime',
                'subcategory' => 'incarceration',
                'enabled' => 1
            ),
            array(
                'api_name' => 'fbi',
                'endpoint' => 'https://api.usa.gov/crime/fbi/sapi/api/data/arrest/states/offense/race/',
                'params' => array(
                    'from' => '2018',
                    'to' => '2023',
                    'API_KEY' => '{API_KEY}'
                ),
                'category' => 'crime',
                'subcategory' => 'police_violence',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bjs',
                'endpoint' => 'https://bjs.ojp.gov/api/v2/prisoners',
                'params' => array(
                    'from' => '2018',
                    'to' => '2023',
                    'apiKey' => '{API_KEY}'
                ),
                'category' => 'crime',
                'subcategory' => 'sentencing',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bjs',
                'endpoint' => 'https://bjs.ojp.gov/api/v2/prisoners',
                'params' => array(
                    'from' => '2018',
                    'to' => '2023',
                    'apiKey' => '{API_KEY}'
                ),
                'category' => 'crime',
                'subcategory' => 'juvenile',
                'enabled' => 1
            ),
            
            // INCOME CATEGORY
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/poverty/saipe',
                'params' => array(
                    'get' => 'NAME,SAEMHI_PT,SAEPOVRTALL_PT',
                    'for' => 'state:*',
                    'time' => '2021',
                    'key' => '{API_KEY}'
                ),
                'category' => 'income',
                'subcategory' => 'household',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/poverty/saipe',
                'params' => array(
                    'get' => 'NAME,SAEMHI_PT,SAEPOVRTALL_PT',
                    'for' => 'state:*',
                    'time' => '2021',
                    'key' => '{API_KEY}'
                ),
                'category' => 'income',
                'subcategory' => 'poverty',
                'enabled' => 1
            ),
            array(
                'api_name' => 'bls',
                'endpoint' => 'https://api.bls.gov/publicAPI/v2/timeseries/data/',
                'params' => array(
                    'seriesid' => 'LEU0252881500A',
                    'startyear' => '2020',
                    'endyear' => '2023',
                    'registrationkey' => '{API_KEY}'
                ),
                'category' => 'income',
                'subcategory' => 'wage_gap',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/timeseries/poverty/saipe',
                'params' => array(
                    'get' => 'NAME,SAEMHI_PT,SAEPOVRTALL_PT',
                    'for' => 'state:*',
                    'time' => '2021',
                    'key' => '{API_KEY}'
                ),
                'category' => 'income',
                'subcategory' => 'income_mobility',
                'enabled' => 1
            ),
            
            // HEALTH CATEGORY
            array(
                'api_name' => 'cdc',
                'endpoint' => 'https://data.cdc.gov/resource/uvpz-9pvy.json',
                'params' => array(
                    '$limit' => '5000',
                    'app_token' => '{API_KEY}'
                ),
                'category' => 'health',
                'subcategory' => 'health-insurance',
                'enabled' => 1
            ),
            array(
                'api_name' => 'cdc',
                'endpoint' => 'https://data.cdc.gov/resource/5h56-n989.json',
                'params' => array(
                    '$limit' => '5000',
                    'app_token' => '{API_KEY}'
                ),
                'category' => 'health',
                'subcategory' => 'life-expectancy',
                'enabled' => 1
            ),
            array(
                'api_name' => 'cdc',
                'endpoint' => 'https://data.cdc.gov/resource/qfx9-f6ib.json',
                'params' => array(
                    '$limit' => '5000',
                    'app_token' => '{API_KEY}'
                ),
                'category' => 'health',
                'subcategory' => 'maternal-health',
                'enabled' => 1
            ),
            array(
                'api_name' => 'cdc',
                'endpoint' => 'https://data.cdc.gov/resource/8ye4-7tfa.json',
                'params' => array(
                    '$limit' => '5000',
                    'app_token' => '{API_KEY}'
                ),
                'category' => 'health',
                'subcategory' => 'chronic-diseases',
                'enabled' => 1
            ),
            array(
                'api_name' => 'cdc',
                'endpoint' => 'https://data.cdc.gov/resource/jsy8-8eg5.json',
                'params' => array(
                    '$limit' => '5000',
                    'app_token' => '{API_KEY}'
                ),
                'category' => 'health',
                'subcategory' => 'healthcare-access',
                'enabled' => 1
            ),
            
            // DEMOGRAPHICS CATEGORY
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/2020/dec/pl',
                'params' => array(
                    'get' => 'P1_001N,P1_003N,P1_004N,P1_005N,P1_006N',
                    'for' => 'state:*',
                    'key' => '{API_KEY}'
                ),
                'category' => 'demographics',
                'subcategory' => 'population',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/2019/acs/acs5/profile',
                'params' => array(
                    'get' => 'DP05_0001E,DP05_0018E,DP05_0024E',
                    'for' => 'state:*',
                    'key' => '{API_KEY}'
                ),
                'category' => 'demographics',
                'subcategory' => 'age',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/2019/acs/acs5/profile',
                'params' => array(
                    'get' => 'DP05_0001E,DP05_0077PE,DP05_0033PE',
                    'for' => 'state:*',
                    'key' => '{API_KEY}'
                ),
                'category' => 'demographics',
                'subcategory' => 'geographic',
                'enabled' => 1
            ),
            array(
                'api_name' => 'census',
                'endpoint' => 'https://api.census.gov/data/2019/acs/acs5',
                'params' => array(
                    'get' => 'B11001_001E,B11001B_001E',
                    'for' => 'state:*',
                    'key' => '{API_KEY}'
                ),
                'category' => 'demographics',
                'subcategory' => 'household',
                'enabled' => 1
            ),
            
            // WEALTH CATEGORY
            array(
                'api_name' => 'federalreserve',
                'endpoint' => 'https://www.federalreserve.gov/econres/files/scf_data.json',
                'params' => array(),
                'category' => 'wealth',
                'subcategory' => 'net_worth',
                'enabled' => 1
            ),
            array(
                'api_name' => 'federalreserve',
                'endpoint' => 'https://www.federalreserve.gov/econres/files/scf_data.json',
                'params' => array(),
                'category' => 'wealth',
                'subcategory' => 'assets',
                'enabled' => 1
            ),
            array(
                'api_name' => 'federalreserve',
                'endpoint' => 'https://www.federalreserve.gov/econres/files/scf_data.json',
                'params' => array(),
                'category' => 'wealth',
                'subcategory' => 'debt',
                'enabled' => 1
            ),
            array(
                'api_name' => 'federalreserve',
                'endpoint' => 'https://www.federalreserve.gov/econres/files/scf_data.json',
                'params' => array(),
                'category' => 'wealth',
                'subcategory' => 'banking',
                'enabled' => 1
            ),
            array(
                'api_name' => 'federalreserve',
                'endpoint' => 'https://www.federalreserve.gov/econres/files/scf_data.json',
                'params' => array(),
                'category' => 'wealth',
                'subcategory' => 'investment',
                'enabled' => 1
            ),
        );
    }
    
    /**
     * Get enabled API configurations
     */
    public static function get_enabled_configs() {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        return $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM $table_api_config WHERE enabled = %d",
                1
            )
        );
    }
    
    /**
     * Get API configurations for a specific category
     */
    public static function get_category_configs($category) {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        return $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM $table_api_config WHERE category = %s",
                $category
            )
        );
    }
    
    /**
     * Update API configuration
     */
    public static function update_config($id, $data) {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        return $wpdb->update(
            $table_api_config,
            $data,
            array('id' => $id)
        );
    }
    
    /**
     * Add new API configuration
     */
    public static function add_config($data) {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        $result = $wpdb->insert(
            $table_api_config,
            array(
                'api_name' => $data['api_name'],
                'endpoint' => $data['endpoint'],
                'params' => json_encode($data['params']),
                'category' => $data['category'],
                'subcategory' => $data['subcategory'],
                'enabled' => isset($data['enabled']) ? $data['enabled'] : 1,
                'last_updated' => current_time('mysql')
            )
        );
        
        if ($result) {
            return $wpdb->insert_id;
        }
        
        return false;
    }
    
    /**
     * Delete API configuration
     */
    public static function delete_config($id) {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        return $wpdb->delete(
            $table_api_config,
            array('id' => $id)
        );
    }
    
    /**
     * Set up scheduled update tasks
     */
    public static function setup_scheduled_updates() {
        if (!wp_next_scheduled('bcs_quarterly_update')) {
            // Schedule quarterly updates (every 3 months)
            wp_schedule_event(time(), 'quarterly', 'bcs_quarterly_update');
        }
    }
}
