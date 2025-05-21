
<div class="wrap bcs-dashboard">
    <h1><?php echo esc_html__('Black Community Statistics Dashboard', 'black-community-stats'); ?></h1>
    
    <div class="bcs-update-info">
        <div class="bcs-card">
            <h2><?php echo esc_html__('Data Status', 'black-community-stats'); ?></h2>
            <?php 
            $options = get_option('bcs_settings');
            $last_update = isset($options['last_update']) ? $options['last_update'] : '';
            
            if ($last_update) {
                $time_diff = human_time_diff(strtotime($last_update), current_time('timestamp'));
                echo '<p>' . sprintf(esc_html__('Last updated: %s (%s ago)', 'black-community-stats'), $last_update, $time_diff) . '</p>';
            } else {
                echo '<p>' . esc_html__('No data updates have been performed yet.', 'black-community-stats') . '</p>';
            }
            ?>
            
            <button id="bcs-update-all" class="button button-primary">
                <?php echo esc_html__('Update All Statistics', 'black-community-stats'); ?>
            </button>
            <span class="spinner bcs-spinner"></span>
        </div>
    </div>
    
    <div class="bcs-dashboard-grid">
        <?php
        // Get one key statistic for each enabled category
        foreach ($categories as $cat_key => $category) {
            if (!isset($category['enabled']) || $category['enabled']) {
                $stats = $data_manager->get_stats($cat_key);
                
                if (!empty($stats) && isset($stats[$cat_key])) {
                    $first_subcat_key = array_key_first($stats[$cat_key]);
                    $first_subcat = $stats[$cat_key][$first_subcat_key];
                    $first_stat_key = array_key_first($first_subcat);
                    $first_stat = $first_subcat[$first_stat_key];
                    
                    // Display card for each category
                    ?>
                    <div class="bcs-card">
                        <h2><?php echo esc_html($category['name']); ?></h2>
                        <h3><?php echo esc_html($first_stat['title']); ?></h3>
                        <p><?php echo esc_html($first_stat['description']); ?></p>
                        
                        <div class="bcs-chart-container" id="chart-<?php echo esc_attr($cat_key); ?>" 
                             data-category="<?php echo esc_attr($cat_key); ?>"
                             data-subcategory="<?php echo esc_attr($first_subcat_key); ?>"
                             data-key="<?php echo esc_attr($first_stat_key); ?>"
                             data-type="<?php echo esc_attr($first_stat['chart_type']); ?>">
                        </div>
                        
                        <a href="<?php echo esc_url(admin_url('admin.php?page=bcs-statistics&category=' . $cat_key)); ?>" class="button">
                            <?php echo esc_html__('View All', 'black-community-stats'); ?>
                        </a>
                    </div>
                    <?php
                } else {
                    // Display empty card for categories without data
                    ?>
                    <div class="bcs-card">
                        <h2><?php echo esc_html($category['name']); ?></h2>
                        <p><?php echo esc_html__('No data available.', 'black-community-stats'); ?></p>
                        
                        <button class="button bcs-update-category" data-category="<?php echo esc_attr($cat_key); ?>">
                            <?php echo esc_html__('Update Data', 'black-community-stats'); ?>
                        </button>
                        <span class="spinner bcs-spinner"></span>
                    </div>
                    <?php
                }
            }
        }
        ?>
    </div>
    
    <div class="bcs-export-section">
        <h2><?php echo esc_html__('Export Options', 'black-community-stats'); ?></h2>
        <form id="bcs-export-form" method="post">
            <select name="category">
                <option value="all"><?php echo esc_html__('All Categories', 'black-community-stats'); ?></option>
                <?php foreach ($categories as $cat_key => $category) {
                    if (!isset($category['enabled']) || $category['enabled']) {
                        echo '<option value="' . esc_attr($cat_key) . '">' . esc_html($category['name']) . '</option>';
                    }
                } ?>
            </select>
            
            <button type="submit" class="button">
                <?php echo esc_html__('Export CSV', 'black-community-stats'); ?>
            </button>
            <span class="spinner bcs-spinner"></span>
        </form>
    </div>
</div>
