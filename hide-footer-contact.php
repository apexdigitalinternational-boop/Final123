<?php
/**
 * Plugin Name: Hide Footer on Contact Me Pages
 * Plugin URI: https://example.com/
 * Description: Adds CSS to hide the footer when the page URL contains "/contact-me" or "/about-me"
 * Version: 1.0.1
 * Author: Apex Digital
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: hide-footer-contact
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Main plugin class
 */
class HideFooterContact {
    
    /**
     * Constructor
     */
    public function __construct() {
        add_action('wp_head', array($this, 'add_conditional_css'));
    }
    
    /**
     * Add CSS and JavaScript modifications based on URL conditions
     */
    public function add_conditional_css() {
        // Get the current URL
        $current_url = $_SERVER['REQUEST_URI'];
        
        // Check if the URL contains either "/contact-me" or "/about-me"
        $is_contact_page = strpos($current_url, '/contact-me') !== false;
        $is_about_page = strpos($current_url, '/about-me') !== false;
        
        // If either condition is met, hide the footer
        if ($is_contact_page || $is_about_page) {
            echo '<style type="text/css">
                footer { 
                    display: none !important; 
                }
            </style>';
        }
        
        // Additional styling and JavaScript only for contact-me page
        if ($is_contact_page) {
            echo '<style type="text/css">
                .konte-map {
                    display: none !important;
                }
                
                @media (max-width: 768px) {
                    /* Your styles here for tablets and smaller screens */
                }
            </style>';
            
            echo '<script type="text/javascript">
                document.addEventListener("DOMContentLoaded", function() {
                    // Find the target container
                    var targetContainer = document.querySelector("div.split-page-featured > div");
                    console.log(targetContainer)
                    if (targetContainer) {
                        // Create the new div with image
                        var newDiv = document.createElement("div");
                        newDiv.innerHTML = \'<img decoding="async" src="https://konte.uix.store/elementor/wp-content/uploads/sites/9/2021/04/home11-1.jpg" title="" alt="" loading="lazy">\';
                        
                        // Append the new div to the target container
                        targetContainer.appendChild(newDiv);
                        console.log(newDiv);
                    }
                });
            </script>';
        }
    }
}

// Initialize the plugin
new HideFooterContact(); 