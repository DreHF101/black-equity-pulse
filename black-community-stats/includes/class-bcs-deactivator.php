
<?php
/**
 * Fired during plugin deactivation.
 */
class BCS_Deactivator {

    /**
     * Plugin deactivation function
     */
    public static function deactivate() {
        // Clear scheduled hooks
        wp_clear_scheduled_hook('bcs_quarterly_update');
        
        // Optionally clear transients
        delete_transient('bcs_last_update_status');
        
        // Flush rewrite rules
        flush_rewrite_rules();
    }
}
