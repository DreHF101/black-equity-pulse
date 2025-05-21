
<?php
$current_category = isset($_GET['category']) ? sanitize_text_field($_GET['category']) : '';
$current_subcategory = isset($_GET['subcategory']) ? sanitize_text_field($_GET['subcategory']) : '';
?>

<div class="wrap bcs-statistics">
    <h1><?php echo esc_html__('Black Community Statistics', 'black-community-stats'); ?></h1>
    
    <div class="bcs-category-tabs">
        <ul class="subsubsub">
            <?php
            $i = 0;
            foreach ($categories as $cat_key => $category) {
                if (!isset($category['enabled']) || $category['enabled']) {
                    $i++;
                    $is_active = ($current_category === $cat_key) ? 'class="current"' : '';
                    
                    echo '<li>';
                    echo '<a href="' . esc_url(admin_url('admin.php?page=bcs-statistics&category=' . $cat_key)) . '" ' . $is_active . '>';
                    echo esc_html($category['name']);
                    echo '</a>';
                    
                    if ($i < count($categories)) {
                        echo ' | ';
                    }
                    
                    echo '</li>';
                }
            }
            ?>
        </ul>
    </div>
    
    <div class="clear"></div>
    
    <?php if ($current_category && isset($categories[$current_category])) : ?>
        <h2><?php echo esc_html($categories[$current_category]['name']); ?> <?php echo esc_html__('Statistics', 'black-community-stats'); ?></h2>
        
        <?php if (isset($categories[$current_category]['subcategories'])) : ?>
            <div class="bcs-subcategory-tabs">
                <ul class="subsubsub">
                    <?php
                    $subcategories = $categories[$current_category]['subcategories'];
                    $i = 0;
                    
                    // Add "All" option
                    $all_active = empty($current_subcategory) ? 'class="current"' : '';
                    echo '<li>';
                    echo '<a href="' . esc_url(admin_url('admin.php?page=bcs-statistics&category=' . $current_category)) . '" ' . $all_active . '>';
                    echo esc_html__('All Subcategories', 'black-community-stats');
                    echo '</a> | ';
                    echo '</li>';
                    
                    foreach ($subcategories as $subcat_key => $subcat_name) {
                        $i++;
                        $is_active = ($current_subcategory === $subcat_key) ? 'class="current"' : '';
                        
                        echo '<li>';
                        echo '<a href="' . esc_url(admin_url('admin.php?page=bcs-statistics&category=' . $current_category . '&subcategory=' . $subcat_key)) . '" ' . $is_active . '>';
                        echo esc_html($subcat_name);
                        echo '</a>';
                        
                        if ($i < count($subcategories)) {
                            echo ' | ';
                        }
                        
                        echo '</li>';
                    }
                    ?>
                </ul>
            </div>
            
            <div class="clear"></div>
        <?php endif; ?>
        
        <?php
        // Get statistics for the current category/subcategory
        $stats = $data_manager->get_stats($current_category, $current_subcategory);
        
        if (!empty($stats) && isset($stats[$current_category])) {
            // Loop through subcategories
            foreach ($stats[$current_category] as $subcat_key => $subcat_stats) {
                if ($current_subcategory && $subcat_key !== $current_subcategory) {
                    continue;
                }
                
                echo '<div class="bcs-subcategory-section">';
                echo '<h3>' . esc_html($categories[$current_category]['subcategories'][$subcat_key]) . '</h3>';
                
                // Loop through statistics in this subcategory
                echo '<div class="bcs-stats-grid">';
                foreach ($subcat_stats as $stat_key => $stat) {
                    ?>
                    <div class="bcs-stat-card">
                        <h4><?php echo esc_html($stat['title']); ?></h4>
                        <p><?php echo esc_html($stat['description']); ?></p>
                        
                        <div class="bcs-chart-container" id="chart-<?php echo esc_attr($current_category . '-' . $subcat_key . '-' . $stat_key); ?>" 
                             data-category="<?php echo esc_attr($current_category); ?>"
                             data-subcategory="<?php echo esc_attr($subcat_key); ?>"
                             data-key="<?php echo esc_attr($stat_key); ?>"
                             data-type="<?php echo esc_attr($stat['chart_type']); ?>">
                        </div>
                        
                        <div class="bcs-stat-meta">
                            <span><?php echo esc_html__('Last updated:', 'black-community-stats'); ?> <?php echo esc_html(date_i18n(get_option('date_format'), strtotime($stat['last_updated']))); ?></span>
                            <button class="button bcs-export-single" data-category="<?php echo esc_attr($current_category); ?>" data-subcategory="<?php echo esc_attr($subcat_key); ?>" data-key="<?php echo esc_attr($stat_key); ?>">
                                <?php echo esc_html__('Export', 'black-community-stats'); ?>
                            </button>
                        </div>
                    </div>
                    <?php
                }
                echo '</div>'; // .bcs-stats-grid
                echo '</div>'; // .bcs-subcategory-section
            }
        } else {
            echo '<div class="bcs-no-data">';
            echo '<p>' . esc_html__('No statistics available for this category.', 'black-community-stats') . '</p>';
            echo '<button class="button button-primary bcs-update-category" data-category="' . esc_attr($current_category) . '">';
            echo esc_html__('Update Data', 'black-community-stats');
            echo '</button>';
            echo '<span class="spinner bcs-spinner"></span>';
            echo '</div>';
        }
        ?>
        
    <?php else : ?>
        <div class="bcs-select-category">
            <p><?php echo esc_html__('Please select a category to view statistics.', 'black-community-stats'); ?></p>
        </div>
    <?php endif; ?>
</div>
