
<?php
/**
 * The core plugin loader class.
 */
class BCS_Loader {

    /**
     * Initialize the plugin and register all hooks
     */
    public function __construct() {
        $this->define_admin_hooks();
        $this->define_public_hooks();
        $this->define_api_hooks();
        $this->schedule_cron_jobs();
    }

    /**
     * Register all of the hooks related to the admin area
     */
    private function define_admin_hooks() {
        $admin = new BCS_Admin();
        
        add_action('admin_enqueue_scripts', array($admin, 'enqueue_styles'));
        add_action('admin_enqueue_scripts', array($admin, 'enqueue_scripts'));
        add_action('admin_menu', array($admin, 'add_admin_menu'));
        add_action('admin_init', array($admin, 'register_settings'));
        add_action('wp_ajax_bcs_manual_update', array($admin, 'handle_manual_update'));
        add_action('wp_ajax_bcs_export_data', array($admin, 'export_data'));
    }

    /**
     * Register all of the hooks related to the public-facing functionality
     */
    private function define_public_hooks() {
        $public = new BCS_Public();
        
        add_action('wp_enqueue_scripts', array($public, 'enqueue_styles'));
        add_action('wp_enqueue_scripts', array($public, 'enqueue_scripts'));
        add_shortcode('black_facts', array($public, 'render_shortcode'));
        add_action('wp_ajax_bcs_get_chart_data', array($public, 'get_chart_data'));
        add_action('wp_ajax_nopriv_bcs_get_chart_data', array($public, 'get_chart_data'));
    }

    /**
     * Register all API related hooks
     */
    private function define_api_hooks() {
        $api_manager = new BCS_API();
        $data_manager = new BCS_Data_Manager();
        
        // Register API endpoints
        add_action('rest_api_init', array($api_manager, 'register_api_routes'));
        
        // Connect API with data manager
        add_filter('bcs_process_api_data', array($data_manager, 'process_and_store_data'), 10, 3);
    }

    /**
     * Set up scheduled cron jobs for regular data updates
     */
    private function schedule_cron_jobs() {
        // Schedule quarterly updates if not already scheduled
        if (!wp_next_scheduled('bcs_quarterly_update')) {
            wp_schedule_event(time(), 'quarterly', 'bcs_quarterly_update');
        }
        
        // Add the cron action
        add_action('bcs_quarterly_update', array(new BCS_API(), 'update_all_data'));
        
        // Register custom cron interval
        add_filter('cron_schedules', array($this, 'add_cron_intervals'));
    }

    /**
     * Add custom cron intervals
     */
    public function add_cron_intervals($schedules) {
        $schedules['quarterly'] = array(
            'interval' => 7889400, // 3 months in seconds (91.3 days)
            'display' => __('Quarterly', 'black-community-stats')
        );
        
        return $schedules;
    }

    /**
     * Run the loader
     */
    public function run() {
        // Any initialization code that needs to run every time
    }
}
