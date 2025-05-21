
<?php
/**
 * Plugin Name: Black Community Statistics
 * Plugin URI: https://blackcommunitystats.org
 * Description: Statistical analysis and visualization tool focused on Black community data across employment, education, housing, crime, income, and other key areas.
 * Version: 1.0.0
 * Author: Black Community Stats
 * Text Domain: black-community-stats
 * Domain Path: /languages
 * License: GPL v2 or later
 */

// If this file is called directly, abort.
if (!defined('WPINC')) {
    die;
}

// Define plugin constants
define('BCS_VERSION', '1.0.0');
define('BCS_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('BCS_PLUGIN_URL', plugin_dir_url(__FILE__));
define('BCS_PLUGIN_BASENAME', plugin_basename(__FILE__));

// Required files
require_once BCS_PLUGIN_DIR . 'includes/class-bcs-loader.php';
require_once BCS_PLUGIN_DIR . 'includes/class-bcs-api.php';
require_once BCS_PLUGIN_DIR . 'includes/class-bcs-data-manager.php';
require_once BCS_PLUGIN_DIR . 'admin/class-bcs-admin.php';
require_once BCS_PLUGIN_DIR . 'public/class-bcs-public.php';

// Activation and deactivation hooks
register_activation_hook(__FILE__, 'bcs_activate');
register_deactivation_hook(__FILE__, 'bcs_deactivate');

/**
 * Plugin activation function
 */
function bcs_activate() {
    require_once BCS_PLUGIN_DIR . 'includes/class-bcs-activator.php';
    BCS_Activator::activate();
}

/**
 * Plugin deactivation function
 */
function bcs_deactivate() {
    require_once BCS_PLUGIN_DIR . 'includes/class-bcs-deactivator.php';
    BCS_Deactivator::deactivate();
}

/**
 * Begins execution of the plugin.
 */
function run_black_community_stats() {
    $loader = new BCS_Loader();
    $loader->run();
}

run_black_community_stats();
