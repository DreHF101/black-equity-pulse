
<?php
/**
 * Handles API interactions with external data sources.
 * 
 * This is the main API class that coordinates between API routes 
 * and data updater components.
 */
class BCS_API {

    /**
     * API routes instance
     */
    private $api_routes;
    
    /**
     * API updater instance
     */
    private $api_updater;
    
    /**
     * Constructor
     */
    public function __construct() {
        // Include required files
        require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-api-routes.php';
        require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-api-updater.php';
        
        // Initialize components
        $this->api_routes = new BCS_API_Routes();
        $this->api_updater = new BCS_API_Updater();
    }

    /**
     * Register REST API routes for the plugin
     */
    public function register_api_routes() {
        $this->api_routes->register_api_routes();
    }
    
    /**
     * Update all data from external APIs
     */
    public function update_all_data() {
        return $this->api_updater->update_all_data();
    }
    
    /**
     * Update data for a specific category
     */
    public function update_category_data($category) {
        return $this->api_updater->update_category_data($category);
    }
}
