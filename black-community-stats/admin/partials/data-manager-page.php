
<div class="wrap bcs-data-manager">
    <h1><?php echo esc_html__('Data Manager', 'black-community-stats'); ?></h1>
    
    <div class="bcs-card">
        <h2><?php echo esc_html__('Update Data', 'black-community-stats'); ?></h2>
        <p><?php echo esc_html__('Manually update statistical data from external sources.', 'black-community-stats'); ?></p>
        
        <button id="bcs-update-all-data" class="button button-primary">
            <?php echo esc_html__('Update All Data', 'black-community-stats'); ?>
        </button>
        <span class="spinner bcs-spinner"></span>
        
        <?php
        $options = get_option('bcs_settings');
        $categories = isset($options['categories']) ? $options['categories'] : array();
        
        if (!empty($categories)) {
            echo '<div class="bcs-category-updates">';
            echo '<h3>' . esc_html__('Update By Category', 'black-community-stats') . '</h3>';
            
            foreach ($categories as $cat_key => $category) {
                if (!isset($category['enabled']) || $category['enabled']) {
                    echo '<button class="button bcs-update-category" data-category="' . esc_attr($cat_key) . '">';
                    echo esc_html($category['name']);
                    echo '</button> ';
                }
            }
            
            echo '</div>';
        }
        ?>
    </div>
    
    <div class="bcs-card">
        <h2><?php echo esc_html__('Last Update Status', 'black-community-stats'); ?></h2>
        <?php if ($last_update_status) : ?>
            <p>
                <?php
                echo sprintf(
                    esc_html__('Last update: Success: %d, Failed: %d', 'black-community-stats'),
                    $last_update_status['success'],
                    $last_update_status['failed']
                );
                ?>
            </p>
            
            <?php if ($last_update_status['failed'] > 0 && !empty($last_update_status['details'])) : ?>
                <h3><?php echo esc_html__('Failed Updates', 'black-community-stats'); ?></h3>
                <table class="widefat">
                    <thead>
                        <tr>
                            <th><?php echo esc_html__('API', 'black-community-stats'); ?></th>
                            <th><?php echo esc_html__('Category', 'black-community-stats'); ?></th>
                            <th><?php echo esc_html__('Subcategory', 'black-community-stats'); ?></th>
                            <th><?php echo esc_html__('Error', 'black-community-stats'); ?></th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($last_update_status['details'] as $api => $categories) : ?>
                            <?php foreach ($categories as $cat => $subcats) : ?>
                                <?php foreach ($subcats as $subcat => $status) : ?>
                                    <?php if ($status !== 'success') : ?>
                                        <tr>
                                            <td><?php echo esc_html($api); ?></td>
                                            <td><?php echo esc_html($cat); ?></td>
                                            <td><?php echo esc_html($subcat); ?></td>
                                            <td><?php echo esc_html($status); ?></td>
                                        </tr>
                                    <?php endif; ?>
                                <?php endforeach; ?>
                            <?php endforeach; ?>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php endif; ?>
        <?php else : ?>
            <p><?php echo esc_html__('No update status available.', 'black-community-stats'); ?></p>
        <?php endif; ?>
    </div>
    
    <div class="bcs-card">
        <h2><?php echo esc_html__('API Configurations', 'black-community-stats'); ?></h2>
        
        <?php if (!empty($api_configs)) : ?>
            <table class="widefat">
                <thead>
                    <tr>
                        <th><?php echo esc_html__('API', 'black-community-stats'); ?></th>
                        <th><?php echo esc_html__('Category', 'black-community-stats'); ?></th>
                        <th><?php echo esc_html__('Subcategory', 'black-community-stats'); ?></th>
                        <th><?php echo esc_html__('Endpoint', 'black-community-stats'); ?></th>
                        <th><?php echo esc_html__('Status', 'black-community-stats'); ?></th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($api_configs as $config) : ?>
                        <tr>
                            <td><?php echo esc_html($config->api_name); ?></td>
                            <td><?php echo esc_html($config->category); ?></td>
                            <td><?php echo esc_html($config->subcategory); ?></td>
                            <td><?php echo esc_html($config->endpoint); ?></td>
                            <td>
                                <?php if ($config->enabled) : ?>
                                    <span class="dashicons dashicons-yes-alt" style="color: green;"></span> 
                                    <?php echo esc_html__('Enabled', 'black-community-stats'); ?>
                                <?php else : ?>
                                    <span class="dashicons dashicons-no-alt" style="color: red;"></span>
                                    <?php echo esc_html__('Disabled', 'black-community-stats'); ?>
                                <?php endif; ?>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php else : ?>
            <p><?php echo esc_html__('No API configurations found.', 'black-community-stats'); ?></p>
        <?php endif; ?>
    </div>
</div>
