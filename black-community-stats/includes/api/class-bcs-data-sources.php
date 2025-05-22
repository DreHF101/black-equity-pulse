
<?php
/**
 * Handles data sources information and API endpoints
 */
class BCS_Data_Sources {
    
    /**
     * Data sources registry
     */
    private $sources = array();
    
    /**
     * Constructor
     */
    public function __construct() {
        $this->register_default_sources();
    }
    
    /**
     * Register default data sources
     */
    private function register_default_sources() {
        $this->sources = array(
            'census' => array(
                'name' => 'U.S. Census Bureau',
                'description' => 'Primary source for demographic and economic data',
                'website' => 'https://www.census.gov',
                'api_endpoint' => 'https://api.census.gov/data',
                'categories' => array('demographics', 'housing', 'income', 'employment', 'education'),
                'update_frequency' => 'Monthly/Yearly (varies by dataset)',
                'reliability_score' => 95,
                'last_updated' => current_time('mysql')
            ),
            'bjs' => array(
                'name' => 'Bureau of Justice Statistics',
                'description' => 'Criminal justice data and analysis',
                'website' => 'https://bjs.ojp.gov',
                'api_endpoint' => 'https://bjs.ojp.gov/api',
                'categories' => array('crime', 'justice', 'law-enforcement'),
                'update_frequency' => 'Yearly',
                'reliability_score' => 87,
                'last_updated' => current_time('mysql')
            ),
            'fbi' => array(
                'name' => 'Federal Bureau of Investigation',
                'description' => 'Crime statistics and law enforcement data',
                'website' => 'https://www.fbi.gov',
                'api_endpoint' => 'https://api.usa.gov/crime/fbi/sapi',
                'categories' => array('crime', 'justice', 'law-enforcement'),
                'update_frequency' => 'Yearly',
                'reliability_score' => 88,
                'last_updated' => current_time('mysql')
            ),
            'cdc' => array(
                'name' => 'Centers for Disease Control and Prevention',
                'description' => 'Health statistics and epidemiological data',
                'website' => 'https://www.cdc.gov',
                'api_endpoint' => 'https://data.cdc.gov/api',
                'categories' => array('health', 'healthcare', 'mortality'),
                'update_frequency' => 'Monthly/Yearly (varies by dataset)',
                'reliability_score' => 93,
                'last_updated' => current_time('mysql')
            ),
            'ed' => array(
                'name' => 'U.S. Department of Education',
                'description' => 'Education statistics and school data',
                'website' => 'https://www.ed.gov',
                'api_endpoint' => 'https://api.data.gov/ed',
                'categories' => array('education', 'academic-achievement', 'school-funding'),
                'update_frequency' => 'Yearly',
                'reliability_score' => 89,
                'last_updated' => current_time('mysql')
            ),
            'bls' => array(
                'name' => 'Bureau of Labor Statistics',
                'description' => 'Employment and labor market data',
                'website' => 'https://www.bls.gov',
                'api_endpoint' => 'https://api.bls.gov',
                'categories' => array('employment', 'labor', 'wages', 'income'),
                'update_frequency' => 'Monthly',
                'reliability_score' => 92,
                'last_updated' => current_time('mysql')
            ),
            'hud' => array(
                'name' => 'Department of Housing and Urban Development',
                'description' => 'Housing and urban development statistics',
                'website' => 'https://www.hud.gov',
                'api_endpoint' => 'https://www.huduser.gov/portal/dataset',
                'categories' => array('housing', 'urban-development', 'homelessness'),
                'update_frequency' => 'Quarterly',
                'reliability_score' => 86,
                'last_updated' => current_time('mysql')
            )
        );
    }
    
    /**
     * Register REST API routes for data sources
     */
    public function register_api_routes() {
        register_rest_route('bcs/v1', '/sources', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_all_sources'),
            'permission_callback' => '__return_true',
        ));
        
        register_rest_route('bcs/v1', '/sources/(?P<id>[a-zA-Z0-9-]+)', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_source'),
            'permission_callback' => '__return_true',
            'args' => array(
                'id' => array(
                    'required' => true,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
            ),
        ));
        
        register_rest_route('bcs/v1', '/sources/categories/(?P<category>[a-zA-Z0-9-]+)', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_sources_by_category'),
            'permission_callback' => '__return_true',
            'args' => array(
                'category' => array(
                    'required' => true,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
            ),
        ));
    }
    
    /**
     * REST API endpoint callback to get all data sources
     */
    public function get_all_sources() {
        return rest_ensure_response($this->sources);
    }
    
    /**
     * REST API endpoint callback to get a specific data source
     */
    public function get_source($request) {
        $id = $request->get_param('id');
        
        if (!isset($this->sources[$id])) {
            return new WP_Error(
                'not_found',
                __('Data source not found.', 'black-community-stats'),
                array('status' => 404)
            );
        }
        
        return rest_ensure_response($this->sources[$id]);
    }
    
    /**
     * REST API endpoint callback to get data sources by category
     */
    public function get_sources_by_category($request) {
        $category = $request->get_param('category');
        $filtered_sources = array();
        
        foreach ($this->sources as $id => $source) {
            if (in_array($category, $source['categories'])) {
                $filtered_sources[$id] = $source;
            }
        }
        
        if (empty($filtered_sources)) {
            return new WP_Error(
                'not_found',
                __('No data sources found for this category.', 'black-community-stats'),
                array('status' => 404)
            );
        }
        
        return rest_ensure_response($filtered_sources);
    }
    
    /**
     * Add a new data source
     */
    public function add_source($id, $source_data) {
        if (isset($this->sources[$id])) {
            return new WP_Error(
                'duplicate',
                __('A data source with this ID already exists.', 'black-community-stats')
            );
        }
        
        $required_fields = array('name', 'description', 'website', 'categories');
        
        foreach ($required_fields as $field) {
            if (!isset($source_data[$field])) {
                return new WP_Error(
                    'missing_field',
                    sprintf(__('Missing required field: %s', 'black-community-stats'), $field)
                );
            }
        }
        
        $this->sources[$id] = $source_data;
        $this->sources[$id]['last_updated'] = current_time('mysql');
        
        return true;
    }
    
    /**
     * Update an existing data source
     */
    public function update_source($id, $source_data) {
        if (!isset($this->sources[$id])) {
            return new WP_Error(
                'not_found',
                __('Data source not found.', 'black-community-stats')
            );
        }
        
        $this->sources[$id] = array_merge($this->sources[$id], $source_data);
        $this->sources[$id]['last_updated'] = current_time('mysql');
        
        return true;
    }
    
    /**
     * Remove a data source
     */
    public function remove_source($id) {
        if (!isset($this->sources[$id])) {
            return new WP_Error(
                'not_found',
                __('Data source not found.', 'black-community-stats')
            );
        }
        
        unset($this->sources[$id]);
        
        return true;
    }
    
    /**
     * Get all data sources
     */
    public function get_sources() {
        return $this->sources;
    }
    
    /**
     * Get a specific data source
     */
    public function get_source_by_id($id) {
        if (!isset($this->sources[$id])) {
            return null;
        }
        
        return $this->sources[$id];
    }
}
