
<div class="wrap bcs-settings">
    <h1><?php echo esc_html__('Black Community Statistics Settings', 'black-community-stats'); ?></h1>
    
    <form method="post" action="options.php">
        <?php
        settings_fields('bcs_settings_group');
        do_settings_sections('bcs-settings');
        submit_button();
        ?>
    </form>
</div>
