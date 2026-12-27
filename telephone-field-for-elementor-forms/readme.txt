=== Telephone field for Elementor Forms ===
Contributors: addonsorg
Tags: Elementor Forms, Phone field, Elementor Forms Phone, Phone form, Telephone field
Requires at least: 2.0
Tested up to: 7.2
Stable tag: 1.5.8
Requires PHP: 5.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

The plugin helps you in creating a country drop-down list with country flag.

== Description ==

[youtube https://www.youtube.com/watch?v=n1vsowQ5whk]

**DEMO**: <https://demo.add-ons.org/demo-international-phone-field/>
**Pro Version**: <https://add-ons.org/plugin/elementor-forms-international-phone-input-mask-field/>
**Document**: <https://add-ons.org/document-elementor-forms-international-phone-masking-field/>

The Telephone field for the Elementor Forms plugin helps you in creating a country drop-down list with country flags. The tag field will automatically add countries name in standard drop-down field of Elementor Forms.

It supports all modern browsers and touch based devices.


== Features ==
- **Easy to use**
- **Phone number validation**: Ensure submitted phone numbers are real numbers. No more throwaway numbers. Less typos.
- **Use Phone meta in conditional logic.**: Trigger conditional logic based on captured metadata.
- **Capture phone meta**: Capture phone type, location, carrier, and more.
- **Filtered and preferred countries.**: Filter which countries are available for selection and place preferred countries at top of selectable list.
- **Auto-detect default country.**: Automatically detect the country code by visitor location or set a default country.
- **Selectable country codes with flags.** Customers can easily select their country code and will appreciate country flags as a visual aid.

== Pro Version ==
* Auto-detect default country
* Search country
* Country Search
* 30-day money-back guarantee
* 1-year support

== Installation ==
**Normal installation**

1. Download the telephone-field-for-Elementor-Forms.zip file to your computer.
2. Unzip the file.
3. Upload the `telephone-field-for-Elementor-Forms` directory to your `/wp-content/plugins/` directory.
4. Activate the plugin through the 'Plugins' menu in WordPress.
5. Document: https://add-ons.org/document-elementor-forms-international-phone-masking-field/


== Frequently Asked Questions ==

= Why is the country flag image blurred? =
The blurred national flag image is due to other plugins optimizing the image incorrectly. Please contact us to fix it.

= Why does the pop-up screen disappear after completing country selection on mobile? =
This is a popup feature of elementor, to fix the error you enable Prevent Closing on Overlay in the popup settings.
<https://add-ons.org/document-elementor-forms-international-phone-masking-field/#document-h2-8>

== Screenshots ==

1. Frontend Working
2. Backend settings
3. Frontend select country
4. Frontend in smartphone
4. Frontend in smartphone choose
4. Frontend in smartphone Search

== Changelog ==
= 1.5.8 =
- Fixed: The Hide Flag and Hide country code options had no effect
- Fixed: The country code (for example +1) is shown next to the flag again
- Fixed: Us Phone format accepted the letters a to i, and an eleventh digit replaced the last one
- Fixed: A space in Only, Exclude or Preferred Countries emptied the country list
- Fixed: A Default Country that is not in Only Countries left the field without a flag
- Fixed: An empty Preferred Countries option still put US and GB at the top of the list
- Fixed: An empty field was marked as invalid after choosing a country
- Fixed: The error message under the field pushed the flag out of line
- Updated: Scripts and styles carry a version number, so browsers load the new files after an update
- Updated: New tutorial video

= 1.5.0 =
- Added: Support RTL

= 1.4.8 =
- Added: Only us phone format

= 1.4.7 =
- Fixed: keyup popup

= 1.4.4 =
- Fixed: Background input

= 1.4.2 =
- Fixed: is_plugin_active function doesn't exist

= 1.4.1 =
- Fixed: Mobile popup

= 1.4.0 =
- Fixed: Compatible with LiteSpeed Cache plugin

= 1.3.8 =
- Fixed: Change text The phone format to Invalid phone format

= 1.3.7 =
- Fixed: Check Validation

= 1.3.6 =
- Fixed: Compatibe with Repeater Fields for Elementor Forms

= 1.3.5 =
- Added: Search country

= 1.3.4 =
- Version 1.0 Initial Release