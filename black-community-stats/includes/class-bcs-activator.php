
<?php
/**
 * Fired during plugin activation.
 */
class BCS_Activator {

    /**
     * Plugin activation function
     */
    public static function activate() {
        // Create necessary database tables
        self::create_tables();
        
        // Set up initial options
        self::setup_options();
        
        // Create required directories
        self::create_directories();
        
        // Add capabilities
        self::add_capabilities();
        
        // Flush rewrite rules
        flush_rewrite_rules();
    }

    /**
     * Create plugin database tables
     */
    private static function create_tables() {
        global $wpdb;
        $charset_collate = $wpdb->get_charset_collate();
        
        // Table for storing statistics data
        $table_stats = $wpdb->prefix . 'bcs_statistics';
        
        // Table for storing historical data
        $table_history = $wpdb->prefix . 'bcs_history';
        
        // Table for storing API configurations
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        // Statistics table SQL
        $sql_stats = "CREATE TABLE IF NOT EXISTS $table_stats (
            id bigint(20) NOT NULL AUTO_INCREMENT,
            category varchar(50) NOT NULL,
            subcategory varchar(50) NOT NULL,
            stat_key varchar(100) NOT NULL,
            stat_value longtext NOT NULL,
            chart_type varchar(20) NOT NULL DEFAULT 'bar',
            last_updated datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY category (category),
            KEY subcategory (subcategory),
            UNIQUE KEY stat_identifier (category,subcategory,stat_key)
        ) $charset_collate;";
        
        // History table SQL
        $sql_history = "CREATE TABLE IF NOT EXISTS $table_history (
            id bigint(20) NOT NULL AUTO_INCREMENT,
            stat_id bigint(20) NOT NULL,
            stat_value longtext NOT NULL,
            timestamp datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY stat_id (stat_id),
            KEY timestamp (timestamp)
        ) $charset_collate;";
        
        // API Configuration table SQL
        $sql_api_config = "CREATE TABLE IF NOT EXISTS $table_api_config (
            id bigint(20) NOT NULL AUTO_INCREMENT,
            api_name varchar(50) NOT NULL,
            api_key varchar(255) DEFAULT NULL,
            endpoint varchar(255) NOT NULL,
            category varchar(50) NOT NULL,
            subcategory varchar(50) DEFAULT NULL,
            params longtext NOT NULL,
            enabled tinyint(1) NOT NULL DEFAULT 1,
            PRIMARY KEY (id),
            UNIQUE KEY api_endpoint (api_name,endpoint,category,subcategory)
        ) $charset_collate;";
        
        // Include WordPress database upgrade utilities
        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
        
        // Create the tables
        dbDelta($sql_stats);
        dbDelta($sql_history);
        dbDelta($sql_api_config);
    }

    /**
     * Set up default plugin options
     */
    private static function setup_options() {
        // Default plugin settings
        $default_options = array(
            'api_keys' => array(
                'census_bureau' => '',
                'bls' => '',
                'fbi' => '',
                'hud' => '',
                'cdc' => '',
                'epi' => ''
            ),
            'update_frequency' => 'quarterly',
            'enable_auto_updates' => 1,
            'historical_data_years' => 5,
            'email_notifications' => 0,
            'notification_email' => get_option('admin_email'),
            'last_update' => '',
            'categories' => array(
                'employment' => array(
                    'name' => 'Employment',
                    'enabled' => 1,
                    'subcategories' => array(
                        'unemployment' => 'Unemployment Rates',
                        'wage_gaps' => 'Wage Disparities',
                        'occupation' => 'Occupational Distribution',
                        'discrimination' => 'Workplace Discrimination'
                    )
                ),
                'housing' => array(
                    'name' => 'Housing',
                    'enabled' => 1,
                    'subcategories' => array(
                        'ownership' => 'Home Ownership Rates',
                        'values' => 'Property Values',
                        'lending' => 'Lending Disparities',
                        'segregation' => 'Housing Segregation'
                    )
                ),
                'education' => array(
                    'name' => 'Education',
                    'enabled' => 1,
                    'subcategories' => array(
                        'graduation' => 'Graduation Rates',
                        'college' => 'College Enrollment',
                        'attainment' => 'Educational Attainment',
                        'funding' => 'School Funding Disparities'
                    )
                ),
                'income' => array(
                    'name' => 'Income',
                    'enabled' => 1,
                    'subcategories' => array(
                        'household' => 'Household Income',
                        'wealth' => 'Wealth Distribution',
                        'poverty' => 'Poverty Rates',
                        'inequality' => 'Income Inequality'
                    )
                ),
                'crime' => array(
                    'name' => 'Crime & Justice',
                    'enabled' => 1,
                    'subcategories' => array(
                        'arrests' => 'Arrest Rates',
                        'incarceration' => 'Incarceration Rates',
                        'sentencing' => 'Sentencing Disparities',
                        'police_violence' => 'Police Use of Force'
                    )
                ),
                'health' => array(
                    'name' => 'Health',
                    'enabled' => 1,
                    'subcategories' => array(
                        'insurance' => 'Health Insurance Coverage',
                        'mortality' => 'Mortality Rates',
                        'diseases' => 'Disease Prevalence',
                        'care_access' => 'Healthcare Access'
                    )
                )
            )
        );
        
        // Save default options
        add_option('bcs_settings', $default_options);
        
        // Default API endpoint configurations
        self::setup_default_api_config();
    }
    
    /**
     * Set up default API configurations
     */
    private static function setup_default_api_config() {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        // Example API configurations for different data sources
        $api_configs = array(
            // Census Bureau APIs
            array(
                'api_name' => 'census_bureau',
                'endpoint' => 'https://api.census.gov/data/timeseries/idb/1year',
                'category' => 'employment',
                'subcategory' => 'unemployment',
                'params' => json_encode(array(
                    'get' => 'UNEMPLOYED,EMPLOYED,TLFORCE',
                    'for' => 'us:*',
                    'race' => 'black',
                    'time' => 'from 2018 to 2023'
                ))
            ),
            array(
                'api_name' => 'census_bureau',
                'endpoint' => 'https://api.census.gov/data/timeseries/idb/1year',
                'category' => 'income',
                'subcategory' => 'household',
                'params' => json_encode(array(
                    'get' => 'HOUSEHOLD_INCOME',
                    'for' => 'us:*',
                    'race' => 'black',
                    'time' => 'from 2018 to 2023'
                ))
            ),
            
            // BLS APIs
            array(
                'api_name' => 'bls',
                'endpoint' => 'https://api.bls.gov/publicAPI/v2/timeseries/data/',
                'category' => 'employment',
                'subcategory' => 'wage_gaps',
                'params' => json_encode(array(
                    'seriesid' => 'LNU04000006',
                    'startyear' => '2018',
                    'endyear' => '2023'
                ))
            ),
            
            // FBI Crime Data APIs
            array(
                'api_name' => 'fbi',
                'endpoint' => 'https://api.usa.gov/crime/fbi/sapi',
                'category' => 'crime',
                'subcategory' => 'arrests',
                'params' => json_encode(array(
                    'page' => '1',
                    'api_key' => '{API_KEY}'
                ))
            ),
            
            // CDC APIs
            array(
                'api_name' => 'cdc',
                'endpoint' => 'https://data.cdc.gov/api/views/sxs8-h27r/rows.json',
                'category' => 'health',
                'subcategory' => 'mortality',
                'params' => json_encode(array(
                    'race' => 'Black or African American'
                ))
            ),
            
            // HUD APIs
            array(
                'api_name' => 'hud',
                'endpoint' => 'https://www.huduser.gov/hudapi/public/census',
                'category' => 'housing',
                'subcategory' => 'ownership',
                'params' => json_encode(array(
                    'type' => 'homeownership',
                    'year' => '2023'
                ))
            )
        );
        
        // Insert default API configurations
        foreach ($api_configs as $config) {
            $wpdb->insert(
                $table_api_config,
                array(
                    'api_name' => $config['api_name'],
                    'endpoint' => $config['endpoint'],
                    'category' => $config['category'],
                    'subcategory' => $config['subcategory'],
                    'params' => $config['params'],
                    'enabled' => 1
                )
            );
        }
    }

    /**
     * Create required directories for plugin data
     */
    private static function create_directories() {
        // Create directory for exported data if it doesn't exist
        $upload_dir = wp_upload_dir();
        $export_dir = $upload_dir['basedir'] . '/bcs-exports';
        
        if (!file_exists($export_dir)) {
            wp_mkdir_p($export_dir);
            
            // Create .htaccess to protect exports
            $htaccess_content = "# Deny direct access to files\n";
            $htaccess_content .= "<FilesMatch \"\\.(csv|json)$\">\n";
            $htaccess_content .= "Order Allow,Deny\n";
            $htaccess_content .= "Deny from all\n";
            $htaccess_content .= "</FilesMatch>\n";
            
            file_put_contents($export_dir . '/.htaccess', $htaccess_content);
        }
        
        // Create directory for cache
        $cache_dir = $upload_dir['basedir'] . '/bcs-cache';
        if (!file_exists($cache_dir)) {
            wp_mkdir_p($cache_dir);
        }
    }

    /**
     * Add plugin capabilities to admin roles
     */
    private static function add_capabilities() {
        $admin_role = get_role('administrator');
        
        if ($admin_role) {
            $admin_role->add_cap('bcs_manage_settings');
            $admin_role->add_cap('bcs_view_statistics');
            $admin_role->add_cap('bcs_export_data');
            $admin_role->add_cap('bcs_update_data');
        }
    }
}
