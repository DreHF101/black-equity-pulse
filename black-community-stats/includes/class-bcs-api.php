
<?php
/**
 * Handles API interactions with external data sources.
 */
class BCS_API {

    /**
     * API keys storage
     */
    private $api_keys;
    
    /**
     * Data manager instance
     */
    private $data_manager;
    
    /**
     * Constructor
     */
    public function __construct() {
        $options = get_option('bcs_settings', array());
        $this->api_keys = isset($options['api_keys']) ? $options['api_keys'] : array();
        
        // Initialize data manager
        if (!$this->data_manager) {
            $this->data_manager = new BCS_Data_Manager();
        }
    }

    /**
     * Register REST API routes for the plugin
     */
    public function register_api_routes() {
        register_rest_route('bcs/v1', '/stats/(?P<category>[a-zA-Z0-9-]+)', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_stats_by_category'),
            'permission_callback' => '__return_true',
            'args' => array(
                'category' => array(
                    'required' => true,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
                'subcategory' => array(
                    'required' => false,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
                'year' => array(
                    'required' => false,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
            ),
        ));
        
        register_rest_route('bcs/v1', '/categories', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_categories'),
            'permission_callback' => '__return_true',
        ));
    }
    
    /**
     * REST API endpoint callback to get statistics by category
     */
    public function get_stats_by_category($request) {
        $category = $request->get_param('category');
        $subcategory = $request->get_param('subcategory');
        $year = $request->get_param('year');
        
        $data = $this->data_manager->get_stats($category, $subcategory, $year);
        
        if (empty($data)) {
            return new WP_Error(
                'no_data',
                __('No statistics found for the specified criteria.', 'black-community-stats'),
                array('status' => 404)
            );
        }
        
        return rest_ensure_response($data);
    }
    
    /**
     * REST API endpoint callback to get all categories
     */
    public function get_categories() {
        $options = get_option('bcs_settings', array());
        $categories = isset($options['categories']) ? $options['categories'] : array();
        
        return rest_ensure_response($categories);
    }

    /**
     * Update all data from external APIs
     */
    public function update_all_data() {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        // Get all enabled API configurations
        $configs = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM $table_api_config WHERE enabled = %d",
                1
            )
        );
        
        $results = array(
            'success' => 0,
            'failed' => 0,
            'details' => array()
        );
        
        if (!empty($configs)) {
            foreach ($configs as $config) {
                $result = $this->fetch_api_data($config);
                
                if ($result['success']) {
                    $results['success']++;
                    $results['details'][$config->api_name][$config->category][$config->subcategory] = 'success';
                } else {
                    $results['failed']++;
                    $results['details'][$config->api_name][$config->category][$config->subcategory] = $result['error'];
                }
            }
        }
        
        // Update the last update timestamp
        $options = get_option('bcs_settings', array());
        $options['last_update'] = current_time('mysql');
        update_option('bcs_settings', $options);
        
        // Store update status as transient
        set_transient('bcs_last_update_status', $results, WEEK_IN_SECONDS);
        
        // Send email notification if enabled
        if (isset($options['email_notifications']) && $options['email_notifications']) {
            $this->send_update_notification($results);
        }
        
        return $results;
    }
    
    /**
     * Update data for a specific category
     */
    public function update_category_data($category) {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        // Get API configurations for the specified category
        $configs = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM $table_api_config WHERE category = %s AND enabled = %d",
                $category,
                1
            )
        );
        
        $results = array(
            'success' => 0,
            'failed' => 0,
            'details' => array()
        );
        
        if (!empty($configs)) {
            foreach ($configs as $config) {
                $result = $this->fetch_api_data($config);
                
                if ($result['success']) {
                    $results['success']++;
                } else {
                    $results['failed']++;
                    $results['details'][$config->subcategory] = $result['error'];
                }
            }
        }
        
        return $results;
    }

    /**
     * Fetch data from an external API based on config
     */
    private function fetch_api_data($config) {
        // Replace API key placeholder in params if needed
        $params = json_decode($config->params, true);
        if (isset($params['api_key']) && $params['api_key'] === '{API_KEY}' && isset($this->api_keys[$config->api_name])) {
            $params['api_key'] = $this->api_keys[$config->api_name];
        }
        
        // Build URL with parameters
        $url = $config->endpoint;
        
        // Add query parameters if this is a GET request
        if (strpos($url, '?') === false) {
            $url .= '?';
        } else {
            $url .= '&';
        }
        
        $url .= http_build_query($params);
        
        // Make API request
        $response = wp_remote_get($url, array(
            'timeout' => 30,
            'headers' => array(
                'Content-Type' => 'application/json',
                'Accept' => 'application/json'
            )
        ));
        
        // Check for errors
        if (is_wp_error($response)) {
            return array(
                'success' => false,
                'error' => $response->get_error_message()
            );
        }
        
        // Get response code and body
        $response_code = wp_remote_retrieve_response_code($response);
        $body = wp_remote_retrieve_body($response);
        
        if ($response_code !== 200) {
            return array(
                'success' => false,
                'error' => "API returned status $response_code"
            );
        }
        
        // Parse the response
        $data = json_decode($body, true);
        
        if (json_last_error() !== JSON_ERROR_NONE) {
            return array(
                'success' => false,
                'error' => 'Invalid JSON response'
            );
        }
        
        // Process and store the data
        $result = apply_filters('bcs_process_api_data', $data, $config->category, $config->subcategory);
        
        if (is_wp_error($result)) {
            return array(
                'success' => false,
                'error' => $result->get_error_message()
            );
        }
        
        return array(
            'success' => true,
            'data' => $result
        );
    }

    /**
     * Send email notification about data updates
     */
    private function send_update_notification($results) {
        $options = get_option('bcs_settings', array());
        $email = isset($options['notification_email']) ? $options['notification_email'] : get_option('admin_email');
        
        $subject = sprintf(
            __('[%s] Black Community Statistics Update Report', 'black-community-stats'),
            get_bloginfo('name')
        );
        
        $success_count = $results['success'];
        $failed_count = $results['failed'];
        
        $message = sprintf(
            __('Black Community Statistics plugin completed a data update on %s.', 'black-community-stats'),
            current_time('mysql')
        );
        
        $message .= "\n\n";
        $message .= sprintf(
            __('Success: %d | Failed: %d', 'black-community-stats'),
            $success_count,
            $failed_count
        );
        
        if ($failed_count > 0 && !empty($results['details'])) {
            $message .= "\n\n";
            $message .= __('Failed updates:', 'black-community-stats');
            $message .= "\n";
            
            foreach ($results['details'] as $api => $categories) {
                foreach ($categories as $category => $subcategories) {
                    foreach ($subcategories as $subcategory => $status) {
                        if ($status !== 'success') {
                            $message .= sprintf(
                                "- %s / %s / %s: %s\n",
                                $api,
                                $category,
                                $subcategory,
                                $status
                            );
                        }
                    }
                }
            }
        }
        
        $message .= "\n\n";
        $message .= sprintf(
            __('You can view detailed statistics in the WordPress admin: %s', 'black-community-stats'),
            admin_url('admin.php?page=black-community-stats')
        );
        
        wp_mail($email, $subject, $message);
    }
}
