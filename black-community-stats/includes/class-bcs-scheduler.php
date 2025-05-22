
<?php
/**
 * Handles scheduling of data update tasks
 */
class BCS_Scheduler {
    
    /**
     * Initialize scheduler
     */
    public function __construct() {
        add_filter('cron_schedules', array($this, 'add_cron_schedules'));
        add_action('bcs_quarterly_update', array($this, 'run_quarterly_update'));
    }
    
    /**
     * Add custom cron schedules
     */
    public function add_cron_schedules($schedules) {
        $schedules['quarterly'] = array(
            'interval' => 7776000, // 90 days
            'display' => __('Quarterly', 'black-community-stats')
        );
        
        return $schedules;
    }
    
    /**
     * Run quarterly data update
     */
    public function run_quarterly_update() {
        // Log update start
        error_log('Black Community Stats: Starting quarterly update');
        
        // Initialize data manager and API updater if needed
        if (!class_exists('BCS_Data_Manager')) {
            require_once plugin_dir_path(dirname(__FILE__)) . 'includes/class-bcs-data-manager.php';
        }
        
        if (!class_exists('BCS_API_Updater')) {
            require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-api-updater.php';
        }
        
        // Create updater instance and run update for all categories
        $api_updater = new BCS_API_Updater();
        $results = $api_updater->update_all_data();
        
        // Log update completion
        error_log('Black Community Stats: Quarterly update completed');
        error_log('Black Community Stats: Update results - ' . print_r($results, true));
        
        // Store the last update timestamp and results
        update_option('bcs_last_quarterly_update', array(
            'timestamp' => current_time('timestamp'),
            'results' => $results
        ));
        
        return $results;
    }
    
    /**
     * Run update for specific category
     */
    public function run_category_update($category) {
        // Initialize API updater if needed
        if (!class_exists('BCS_API_Updater')) {
            require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-api-updater.php';
        }
        
        // Create updater instance and run update for specific category
        $api_updater = new BCS_API_Updater();
        return $api_updater->update_category_data($category);
    }
    
    /**
     * Get last update status
     */
    public function get_last_update_status() {
        $last_update = get_option('bcs_last_quarterly_update', array());
        $status = get_transient('bcs_last_update_status');
        
        return array(
            'last_update' => $last_update,
            'status' => $status
        );
    }
    
    /**
     * Schedule next update
     */
    public function schedule_next_update() {
        // Clear existing scheduled events
        $timestamp = wp_next_scheduled('bcs_quarterly_update');
        if ($timestamp) {
            wp_unschedule_event($timestamp, 'bcs_quarterly_update');
        }
        
        // Schedule new event
        wp_schedule_event(time(), 'quarterly', 'bcs_quarterly_update');
        
        return true;
    }
    
    /**
     * Run immediate update
     */
    public function run_immediate_update() {
        return $this->run_quarterly_update();
    }
}
