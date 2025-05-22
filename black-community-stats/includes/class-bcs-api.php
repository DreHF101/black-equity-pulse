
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
     * Data sources instance
     */
    private $data_sources;
    
    /**
     * Constructor
     */
    public function __construct() {
        // Include required files
        require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-api-routes.php';
        require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-api-updater.php';
        require_once plugin_dir_path(dirname(__FILE__)) . 'includes/api/class-bcs-data-sources.php';
        
        // Initialize components
        $this->api_routes = new BCS_API_Routes();
        $this->api_updater = new BCS_API_Updater();
        $this->data_sources = new BCS_Data_Sources();
    }

    /**
     * Register REST API routes for the plugin
     */
    public function register_api_routes() {
        $this->api_routes->register_api_routes();
        $this->data_sources->register_api_routes();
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
    
    /**
     * Get all data sources
     */
    public function get_data_sources() {
        return $this->data_sources->get_sources();
    }
    
    /**
     * Get a specific data source
     */
    public function get_data_source($id) {
        return $this->data_sources->get_source_by_id($id);
    }
    
    /**
     * Add a new data source
     */
    public function add_data_source($id, $source_data) {
        return $this->data_sources->add_source($id, $source_data);
    }
    
    /**
     * Update an existing data source
     */
    public function update_data_source($id, $source_data) {
        return $this->data_sources->update_source($id, $source_data);
    }
    
    /**
     * Remove a data source
     */
    public function remove_data_source($id) {
        return $this->data_sources->remove_source($id);
    }
}
