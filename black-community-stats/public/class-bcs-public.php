
<?php
/**
 * The public-facing functionality of the plugin.
 */
class BCS_Public {

    /**
     * Initialize the class and set its properties.
     */
    public function __construct() {
        // Nothing special needed in constructor
    }

    /**
     * Register the stylesheets for the public-facing side of the site.
     */
    public function enqueue_styles() {
        wp_enqueue_style(
            'bcs-public',
            BCS_PLUGIN_URL . 'public/css/bcs-public.css',
            array(),
            BCS_VERSION,
            'all'
        );
    }

    /**
     * Register the JavaScript for the public-facing side of the site.
     */
    public function enqueue_scripts() {
        // Register D3.js
        wp_enqueue_script(
            'bcs-d3',
            'https://d3js.org/d3.v7.min.js',
            array(),
            '7.0.0',
            true
        );
        
        // Public script
        wp_enqueue_script(
            'bcs-public',
            BCS_PLUGIN_URL . 'public/js/bcs-public.js',
            array('jquery', 'bcs-d3'),
            BCS_VERSION,
            true
        );
        
        // Localize script with data and ajax URL
        wp_localize_script('bcs-public', 'bcsData', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('bcs_public_nonce'),
            'rest_url' => rest_url('bcs/v1/')
        ));
    }

    /**
     * Render the shortcode for displaying statistics
     */
    public function render_shortcode($atts) {
        // Enqueue necessary assets
        $this->enqueue_styles();
        $this->enqueue_scripts();
        
        // Parse shortcode attributes
        $atts = shortcode_atts(
            array(
                'category' => 'all',
                'subcategory' => '',
                'year' => '',
                'show_charts' => 'true',
                'show_tables' => 'true',
                'layout' => 'grid', // grid or list
                'title' => 'true',
                'description' => 'true',
                'theme' => 'default'
            ),
            $atts,
            'black_facts'
        );
        
        // Convert string attributes to boolean where needed
        $show_charts = filter_var($atts['show_charts'], FILTER_VALIDATE_BOOLEAN);
        $show_tables = filter_var($atts['show_tables'], FILTER_VALIDATE_BOOLEAN);
        $show_title = filter_var($atts['title'], FILTER_VALIDATE_BOOLEAN);
        $show_description = filter_var($atts['description'], FILTER_VALIDATE_BOOLEAN);
        
        // Start output buffering
        ob_start();
        
        // Get settings and categories
        $options = get_option('bcs_settings', array());
        $categories = isset($options['categories']) ? $options['categories'] : array();
        
        // Get data manager
        $data_manager = new BCS_Data_Manager();
        
        // Main container with theme
        echo '<div class="bcs-container bcs-theme-' . esc_attr($atts['theme']) . '">';
        
        // Display single category if specified
        if ($atts['category'] !== 'all') {
            $this->render_category(
                $atts['category'],
                $atts['subcategory'],
                $atts['year'],
                $show_charts,
                $show_tables,
                $atts['layout'],
                $show_title,
                $show_description,
                $categories,
                $data_manager
            );
        } else {
            // Display all enabled categories
            foreach ($categories as $cat_key => $category) {
                if (!isset($category['enabled']) || $category['enabled']) {
                    $this->render_category(
                        $cat_key,
                        $atts['subcategory'],
                        $atts['year'],
                        $show_charts,
                        $show_tables,
                        $atts['layout'],
                        $show_title,
                        $show_description,
                        $categories,
                        $data_manager
                    );
                }
            }
        }
        
        // Add export button
        echo '<div class="bcs-export">';
        echo '<button class="bcs-export-button" data-category="' . esc_attr($atts['category']) . '" data-subcategory="' . esc_attr($atts['subcategory']) . '">';
        echo esc_html__('Export Data', 'black-community-stats');
        echo '</button>';
        echo '</div>';
        
        echo '</div>'; // .bcs-container
        
        // Get the buffered content
        $output = ob_get_clean();
        
        return $output;
    }
    
    /**
     * Render a single category
     */
    private function render_category($category, $subcategory, $year, $show_charts, $show_tables, $layout, $show_title, $show_description, $categories, $data_manager) {
        // Skip if category doesn't exist in settings
        if (!isset($categories[$category])) {
            return;
        }
        
        // Get statistics data
        $stats = $data_manager->get_stats($category, $subcategory, $year);
        
        if (empty($stats) || !isset($stats[$category])) {
            echo '<div class="bcs-no-data">';
            echo '<p>' . esc_html__('No statistics available for this category.', 'black-community-stats') . '</p>';
            echo '</div>';
            return;
        }
        
        // Category container
        echo '<div class="bcs-category" id="bcs-category-' . esc_attr($category) . '">';
        
        // Category title
        if ($show_title) {
            echo '<h2 class="bcs-category-title">' . esc_html($categories[$category]['name']) . '</h2>';
        }
        
        // Subcategories loop
        foreach ($stats[$category] as $subcat_key => $subcat_stats) {
            // Skip if a specific subcategory is requested and this isn't it
            if ($subcategory && $subcat_key !== $subcategory) {
                continue;
            }
            
            // Subcategory container
            echo '<div class="bcs-subcategory" id="bcs-subcategory-' . esc_attr($subcat_key) . '">';
            
            // Subcategory title
            if ($show_title && isset($categories[$category]['subcategories'][$subcat_key])) {
                echo '<h3 class="bcs-subcategory-title">' . esc_html($categories[$category]['subcategories'][$subcat_key]) . '</h3>';
            }
            
            // Statistics grid/list
            $container_class = 'bcs-layout-' . $layout;
            echo '<div class="bcs-stats-container ' . $container_class . '">';
            
            // Loop through statistics
            foreach ($subcat_stats as $stat_key => $stat) {
                echo '<div class="bcs-stat-item">';
                
                // Statistic title
                if ($show_title) {
                    echo '<h4 class="bcs-stat-title">' . esc_html($stat['title']) . '</h4>';
                }
                
                // Statistic description
                if ($show_description) {
                    echo '<p class="bcs-stat-description">' . esc_html($stat['description']) . '</p>';
                }
                
                // Chart (if enabled)
                if ($show_charts) {
                    echo '<div class="bcs-chart-container" id="chart-' . esc_attr("{$category}-{$subcat_key}-{$stat_key}") . '" ';
                    echo 'data-category="' . esc_attr($category) . '" ';
                    echo 'data-subcategory="' . esc_attr($subcat_key) . '" ';
                    echo 'data-key="' . esc_attr($stat_key) . '" ';
                    echo 'data-type="' . esc_attr($stat['chart_type']) . '">';
                    echo '</div>';
                }
                
                // Data table (if enabled)
                if ($show_tables && isset($stat['data'])) {
                    echo '<div class="bcs-table-container">';
                    $this->render_data_table($stat['data']);
                    echo '</div>';
                }
                
                // Metadata
                echo '<div class="bcs-stat-meta">';
                echo '<span class="bcs-stat-updated">' . esc_html__('Last updated:', 'black-community-stats') . ' ';
                echo esc_html(date_i18n(get_option('date_format'), strtotime($stat['last_updated']))) . '</span>';
                echo '</div>';
                
                echo '</div>'; // .bcs-stat-item
            }
            
            echo '</div>'; // .bcs-stats-container
            echo '</div>'; // .bcs-subcategory
        }
        
        echo '</div>'; // .bcs-category
    }
    
    /**
     * Render a data table
     */
    private function render_data_table($data) {
        if (!isset($data['labels']) || !isset($data['datasets']) || empty($data['datasets'])) {
            return;
        }
        
        echo '<table class="bcs-data-table">';
        
        // Header row
        echo '<thead><tr>';
        echo '<th>' . esc_html__('Category', 'black-community-stats') . '</th>';
        
        foreach ($data['labels'] as $label) {
            echo '<th>' . esc_html($label) . '</th>';
        }
        
        echo '</tr></thead>';
        
        // Data rows
        echo '<tbody>';
        
        foreach ($data['datasets'] as $dataset) {
            echo '<tr>';
            
            // Dataset label
            echo '<td>' . (isset($dataset['label']) ? esc_html($dataset['label']) : '') . '</td>';
            
            // Data values
            foreach ($dataset['data'] as $value) {
                echo '<td>' . esc_html($value) . '</td>';
            }
            
            echo '</tr>';
        }
        
        echo '</tbody>';
        echo '</table>';
    }

    /**
     * AJAX handler to get chart data
     */
    public function get_chart_data() {
        // Verify nonce
        if (!isset($_POST['nonce']) || !wp_verify_nonce($_POST['nonce'], 'bcs_public_nonce')) {
            wp_send_json_error(array('message' => __('Security check failed.', 'black-community-stats')));
        }
        
        // Get parameters
        $category = isset($_POST['category']) ? sanitize_text_field($_POST['category']) : '';
        $subcategory = isset($_POST['subcategory']) ? sanitize_text_field($_POST['subcategory']) : '';
        $key = isset($_POST['key']) ? sanitize_text_field($_POST['key']) : '';
        
        if (empty($category) || empty($subcategory) || empty($key)) {
            wp_send_json_error(array('message' => __('Missing required parameters.', 'black-community-stats')));
        }
        
        // Get the data
        $data_manager = new BCS_Data_Manager();
        $stats = $data_manager->get_stats($category, $subcategory);
        
        if (empty($stats) || !isset($stats[$category][$subcategory][$key])) {
            wp_send_json_error(array('message' => __('Data not found.', 'black-community-stats')));
        }
        
        $stat = $stats[$category][$subcategory][$key];
        
        wp_send_json_success($stat);
    }
}
