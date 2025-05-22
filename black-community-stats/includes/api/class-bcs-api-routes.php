
<?php
/**
 * Handles API route registration and endpoint callbacks
 */
class BCS_API_Routes {
    
    /**
     * Data manager instance
     */
    private $data_manager;
    
    /**
     * Constructor
     */
    public function __construct() {
        // Initialize data manager
        $this->data_manager = new BCS_Data_Manager();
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
}
