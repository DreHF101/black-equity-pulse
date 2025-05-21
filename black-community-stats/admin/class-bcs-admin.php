
<?php
/**
 * The admin-specific functionality of the plugin.
 */
class BCS_Admin {

    /**
     * Initialize the class and set its properties.
     */
    public function __construct() {
        // Nothing special needed in constructor
    }

    /**
     * Register the stylesheets for the admin area.
     */
    public function enqueue_styles() {
        wp_enqueue_style(
            'bcs-admin',
            BCS_PLUGIN_URL . 'admin/css/bcs-admin.css',
            array(),
            BCS_VERSION,
            'all'
        );
    }

    /**
     * Register the JavaScript for the admin area.
     */
    public function enqueue_scripts($hook) {
        // Only load scripts on our admin pages
        if (strpos($hook, 'black-community-stats') === false) {
            return;
        }
        
        // Register D3.js
        wp_enqueue_script(
            'bcs-d3',
            'https://d3js.org/d3.v7.min.js',
            array(),
            '7.0.0',
            true
        );
        
        // Admin script
        wp_enqueue_script(
            'bcs-admin',
            BCS_PLUGIN_URL . 'admin/js/bcs-admin.js',
            array('jquery', 'bcs-d3'),
            BCS_VERSION,
            true
        );
        
        // Localize script with data and ajax URL
        wp_localize_script('bcs-admin', 'bcsData', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('bcs_admin_nonce'),
            'rest_url' => rest_url('bcs/v1/'),
        ));
    }

    /**
     * Register the admin menu
     */
    public function add_admin_menu() {
        // Main menu item
        add_menu_page(
            __('Black Community Statistics', 'black-community-stats'),
            __('Black Community Stats', 'black-community-stats'),
            'bcs_manage_settings',
            'black-community-stats',
            array($this, 'display_dashboard_page'),
            'dashicons-chart-bar',
            25
        );
        
        // Dashboard submenu
        add_submenu_page(
            'black-community-stats',
            __('Dashboard', 'black-community-stats'),
            __('Dashboard', 'black-community-stats'),
            'bcs_view_statistics',
            'black-community-stats',
            array($this, 'display_dashboard_page')
        );
        
        // Statistics submenu
        add_submenu_page(
            'black-community-stats',
            __('Statistics', 'black-community-stats'),
            __('Statistics', 'black-community-stats'),
            'bcs_view_statistics',
            'bcs-statistics',
            array($this, 'display_statistics_page')
        );
        
        // Data Manager submenu
        add_submenu_page(
            'black-community-stats',
            __('Data Manager', 'black-community-stats'),
            __('Data Manager', 'black-community-stats'),
            'bcs_update_data',
            'bcs-data-manager',
            array($this, 'display_data_manager_page')
        );
        
        // Settings submenu
        add_submenu_page(
            'black-community-stats',
            __('Settings', 'black-community-stats'),
            __('Settings', 'black-community-stats'),
            'bcs_manage_settings',
            'bcs-settings',
            array($this, 'display_settings_page')
        );
    }

    /**
     * Register plugin settings
     */
    public function register_settings() {
        register_setting(
            'bcs_settings_group',
            'bcs_settings',
            array($this, 'validate_settings')
        );
        
        // API Keys section
        add_settings_section(
            'bcs_api_keys_section',
            __('API Keys', 'black-community-stats'),
            array($this, 'api_keys_section_callback'),
            'bcs-settings'
        );
        
        // Data Update section
        add_settings_section(
            'bcs_data_update_section',
            __('Data Updates', 'black-community-stats'),
            array($this, 'data_update_section_callback'),
            'bcs-settings'
        );
        
        // Categories section
        add_settings_section(
            'bcs_categories_section',
            __('Categories', 'black-community-stats'),
            array($this, 'categories_section_callback'),
            'bcs-settings'
        );
        
        // Notifications section
        add_settings_section(
            'bcs_notifications_section',
            __('Notifications', 'black-community-stats'),
            array($this, 'notifications_section_callback'),
            'bcs-settings'
        );
        
        // Add settings fields
        $this->add_settings_fields();
    }
    
    /**
     * Add all settings fields
     */
    private function add_settings_fields() {
        // API Key fields
        $api_services = array(
            'census_bureau' => __('U.S. Census Bureau', 'black-community-stats'),
            'bls' => __('Bureau of Labor Statistics', 'black-community-stats'),
            'fbi' => __('Federal Bureau of Investigation', 'black-community-stats'),
            'hud' => __('Housing and Urban Development', 'black-community-stats'),
            'cdc' => __('Centers for Disease Control', 'black-community-stats'),
            'epi' => __('Economic Policy Institute', 'black-community-stats')
        );
        
        foreach ($api_services as $key => $label) {
            add_settings_field(
                'bcs_api_key_' . $key,
                $label,
                array($this, 'api_key_field_callback'),
                'bcs-settings',
                'bcs_api_keys_section',
                array('key' => $key)
            );
        }
        
        // Update frequency field
        add_settings_field(
            'bcs_update_frequency',
            __('Update Frequency', 'black-community-stats'),
            array($this, 'update_frequency_callback'),
            'bcs-settings',
            'bcs_data_update_section'
        );
        
        // Auto update field
        add_settings_field(
            'bcs_enable_auto_updates',
            __('Automatic Updates', 'black-community-stats'),
            array($this, 'enable_auto_updates_callback'),
            'bcs-settings',
            'bcs_data_update_section'
        );
        
        // Historical data retention
        add_settings_field(
            'bcs_historical_data_years',
            __('Historical Data Retention', 'black-community-stats'),
            array($this, 'historical_data_years_callback'),
            'bcs-settings',
            'bcs_data_update_section'
        );
        
        // Email notification field
        add_settings_field(
            'bcs_email_notifications',
            __('Email Notifications', 'black-community-stats'),
            array($this, 'email_notifications_callback'),
            'bcs-settings',
            'bcs_notifications_section'
        );
        
        // Notification email field
        add_settings_field(
            'bcs_notification_email',
            __('Notification Email', 'black-community-stats'),
            array($this, 'notification_email_callback'),
            'bcs-settings',
            'bcs_notifications_section'
        );
    }

    /**
     * Validate settings before saving
     */
    public function validate_settings($input) {
        $options = get_option('bcs_settings', array());
        
        // Validate API Keys
        if (isset($input['api_keys'])) {
            foreach ($input['api_keys'] as $key => $value) {
                $options['api_keys'][$key] = sanitize_text_field($value);
            }
        }
        
        // Validate update frequency
        if (isset($input['update_frequency'])) {
            $options['update_frequency'] = sanitize_text_field($input['update_frequency']);
        }
        
        // Validate auto updates
        $options['enable_auto_updates'] = isset($input['enable_auto_updates']) ? 1 : 0;
        
        // Validate historical data years
        if (isset($input['historical_data_years'])) {
            $options['historical_data_years'] = intval($input['historical_data_years']);
        }
        
        // Validate email notifications
        $options['email_notifications'] = isset($input['email_notifications']) ? 1 : 0;
        
        // Validate notification email
        if (isset($input['notification_email'])) {
            $options['notification_email'] = sanitize_email($input['notification_email']);
        }
        
        // Validate categories
        if (isset($input['categories'])) {
            foreach ($input['categories'] as $cat_key => $cat_value) {
                if (isset($options['categories'][$cat_key])) {
                    $options['categories'][$cat_key]['enabled'] = isset($cat_value['enabled']) ? 1 : 0;
                }
            }
        }
        
        return $options;
    }

    /**
     * Display the dashboard page
     */
    public function display_dashboard_page() {
        // Get data for the dashboard
        $data_manager = new BCS_Data_Manager();
        $categories = get_option('bcs_settings')['categories'];
        
        include_once BCS_PLUGIN_DIR . 'admin/partials/dashboard-page.php';
    }

    /**
     * Display the statistics page
     */
    public function display_statistics_page() {
        // Get full statistics data
        $data_manager = new BCS_Data_Manager();
        $categories = get_option('bcs_settings')['categories'];
        
        include_once BCS_PLUGIN_DIR . 'admin/partials/statistics-page.php';
    }

    /**
     * Display the data manager page
     */
    public function display_data_manager_page() {
        global $wpdb;
        $table_api_config = $wpdb->prefix . 'bcs_api_config';
        
        // Get API configurations
        $api_configs = $wpdb->get_results("SELECT * FROM $table_api_config ORDER BY api_name, category, subcategory");
        
        // Get last update status
        $last_update_status = get_transient('bcs_last_update_status');
        
        include_once BCS_PLUGIN_DIR . 'admin/partials/data-manager-page.php';
    }

    /**
     * Display the settings page
     */
    public function display_settings_page() {
        include_once BCS_PLUGIN_DIR . 'admin/partials/settings-page.php';
    }

    /**
     * Section callbacks
     */
    public function api_keys_section_callback() {
        echo '<p>' . __('Enter your API keys for the following data sources:', 'black-community-stats') . '</p>';
    }
    
    public function data_update_section_callback() {
        echo '<p>' . __('Configure how and when data is updated:', 'black-community-stats') . '</p>';
    }
    
    public function categories_section_callback() {
        echo '<p>' . __('Enable or disable statistical categories:', 'black-community-stats') . '</p>';
    }
    
    public function notifications_section_callback() {
        echo '<p>' . __('Configure email notifications for data updates:', 'black-community-stats') . '</p>';
    }

    /**
     * Field callbacks
     */
    public function api_key_field_callback($args) {
        $options = get_option('bcs_settings');
        $key = $args['key'];
        $value = isset($options['api_keys'][$key]) ? $options['api_keys'][$key] : '';
        
        echo '<input type="text" id="bcs_api_key_' . esc_attr($key) . '" name="bcs_settings[api_keys][' . esc_attr($key) . ']" value="' . esc_attr($value) . '" class="regular-text" />';
        
        // Add guidance for obtaining API keys
        switch ($key) {
            case 'census_bureau':
                echo '<p class="description">' . __('Get a key at <a href="https://api.census.gov/data/key_signup.html" target="_blank">Census Bureau API</a>', 'black-community-stats') . '</p>';
                break;
            case 'bls':
                echo '<p class="description">' . __('Register at <a href="https://data.bls.gov/registrationEngine/" target="_blank">BLS Data API</a>', 'black-community-stats') . '</p>';
                break;
            case 'fbi':
                echo '<p class="description">' . __('Request access at <a href="https://crime-data-explorer.fr.cloud.gov/api" target="_blank">FBI Crime Data API</a>', 'black-community-stats') . '</p>';
                break;
            default:
                echo '<p class="description">' . __('Enter your API key if required', 'black-community-stats') . '</p>';
        }
    }
    
    public function update_frequency_callback() {
        $options = get_option('bcs_settings');
        $frequency = isset($options['update_frequency']) ? $options['update_frequency'] : 'quarterly';
        
        $frequencies = array(
            'daily' => __('Daily', 'black-community-stats'),
            'weekly' => __('Weekly', 'black-community-stats'),
            'monthly' => __('Monthly', 'black-community-stats'),
            'quarterly' => __('Quarterly', 'black-community-stats'),
            'annually' => __('Annually', 'black-community-stats')
        );
        
        echo '<select id="bcs_update_frequency" name="bcs_settings[update_frequency]">';
        foreach ($frequencies as $key => $label) {
            echo '<option value="' . esc_attr($key) . '" ' . selected($frequency, $key, false) . '>' . esc_html($label) . '</option>';
        }
        echo '</select>';
    }
    
    public function enable_auto_updates_callback() {
        $options = get_option('bcs_settings');
        $enabled = isset($options['enable_auto_updates']) ? $options['enable_auto_updates'] : 1;
        
        echo '<input type="checkbox" id="bcs_enable_auto_updates" name="bcs_settings[enable_auto_updates]" value="1" ' . checked(1, $enabled, false) . ' />';
        echo '<label for="bcs_enable_auto_updates">' . __('Enable automatic data updates', 'black-community-stats') . '</label>';
    }
    
    public function historical_data_years_callback() {
        $options = get_option('bcs_settings');
        $years = isset($options['historical_data_years']) ? $options['historical_data_years'] : 5;
        
        echo '<input type="number" id="bcs_historical_data_years" name="bcs_settings[historical_data_years]" value="' . esc_attr($years) . '" min="1" max="10" />';
        echo '<p class="description">' . __('Number of years of historical data to keep', 'black-community-stats') . '</p>';
    }
    
    public function email_notifications_callback() {
        $options = get_option('bcs_settings');
        $enabled = isset($options['email_notifications']) ? $options['email_notifications'] : 0;
        
        echo '<input type="checkbox" id="bcs_email_notifications" name="bcs_settings[email_notifications]" value="1" ' . checked(1, $enabled, false) . ' />';
        echo '<label for="bcs_email_notifications">' . __('Send email notifications after data updates', 'black-community-stats') . '</label>';
    }
    
    public function notification_email_callback() {
        $options = get_option('bcs_settings');
        $email = isset($options['notification_email']) ? $options['notification_email'] : get_option('admin_email');
        
        echo '<input type="email" id="bcs_notification_email" name="bcs_settings[notification_email]" value="' . esc_attr($email) . '" class="regular-text" />';
    }

    /**
     * Handle manual data update request
     */
    public function handle_manual_update() {
        // Check permissions
        if (!current_user_can('bcs_update_data')) {
            wp_send_json_error(array('message' => __('You do not have permission to perform this action.', 'black-community-stats')));
        }
        
        // Check nonce
        if (!isset($_POST['nonce']) || !wp_verify_nonce($_POST['nonce'], 'bcs_admin_nonce')) {
            wp_send_json_error(array('message' => __('Security check failed.', 'black-community-stats')));
        }
        
        // Get update parameter (all or specific category)
        $update_target = isset($_POST['update']) ? sanitize_text_field($_POST['update']) : 'all';
        
        $api = new BCS_API();
        
        if ($update_target === 'all') {
            $result = $api->update_all_data();
        } else {
            $result = $api->update_category_data($update_target);
        }
        
        if (isset($result['failed']) && $result['failed'] > 0) {
            wp_send_json_error(array(
                'message' => sprintf(
                    __('Update completed with errors. Success: %d, Failed: %d', 'black-community-stats'),
                    $result['success'],
                    $result['failed']
                ),
                'details' => $result['details']
            ));
        } else {
            wp_send_json_success(array(
                'message' => sprintf(
                    __('Update completed successfully. Updated %d data points.', 'black-community-stats'),
                    $result['success']
                )
            ));
        }
    }

    /**
     * Handle data export request
     */
    public function export_data() {
        // Check permissions
        if (!current_user_can('bcs_export_data')) {
            wp_send_json_error(array('message' => __('You do not have permission to perform this action.', 'black-community-stats')));
        }
        
        // Check nonce
        if (!isset($_POST['nonce']) || !wp_verify_nonce($_POST['nonce'], 'bcs_admin_nonce')) {
            wp_send_json_error(array('message' => __('Security check failed.', 'black-community-stats')));
        }
        
        // Get export parameters
        $category = isset($_POST['category']) ? sanitize_text_field($_POST['category']) : null;
        $subcategory = isset($_POST['subcategory']) ? sanitize_text_field($_POST['subcategory']) : null;
        
        if ($category === 'all') {
            $category = null;
        }
        
        $data_manager = new BCS_Data_Manager();
        $result = $data_manager->export_as_csv($category, $subcategory);
        
        if (is_wp_error($result)) {
            wp_send_json_error(array('message' => $result->get_error_message()));
        } else {
            wp_send_json_success(array(
                'message' => __('Export created successfully.', 'black-community-stats'),
                'file_url' => $result['file_url']
            ));
        }
    }
}
