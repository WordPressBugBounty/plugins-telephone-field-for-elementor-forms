( function( $ ) {
	"use strict";
	jQuery(document).ready(function($) {
		setTimeout(function(){ 
			$(".elementor").not(".elementor-location-popup").each(function(e){
				$( "input.elementor-field-telephone", $(this) ).each(function( index ) {
					elementor_field_telephone($(this));
				});
			}) 
		}, 200);
        jQuery( document ).on( 'elementor/popup/show', () => {
            $( "input.elementor-field-telephone" ).each(function( index ) {
                    elementor_field_telephone($(this));
            });
        } );
		$("input").on("done_load_repeater",function(e){
			$( "input.elementor-field-telephone" ).each(function( index ) {
					elementor_field_telephone($(this));
			});
		})
		function elementor_field_telephone(field){
			var onlyCountries_data = field.data("onlyct");
			var exclude = field.data("excludecountries");
			var preferredCountries_data = field.data("pre");
			var geoIpLookup_data = field.data("auto");
			var countrySearch = field.data("telephone_search");
			var initialCountry_data = field.data("defcountry");
			// "Hide Flag" and "Hide country code" switches. The library keeps the flag when both are hidden,
			// because the country button needs something to show.
			var showFlags = field.data("hide_flag") != "yes";
			var showDialCode = field.data("hide_code") != "yes";
			var input = "form_fields["+field.data("name")+"]";
			//field.attr('name',"form_fields[]");
			if(countrySearch == "yes"){
				countrySearch = true;
			}else{
				countrySearch = false;
			}
			// "us | CA |mx" -> ["us","ca","mx"]. A space in a list used to empty the whole list.
			var country_codes = function(value){
				if (value === undefined || value === null) {
					return [];
				}
				return $.map(String(value).split('|'), function(code){
					code = $.trim(code).toLowerCase();
					return code == "" ? null : code;
				});
			};
			onlyCountries_data = country_codes(onlyCountries_data);
			exclude = country_codes(exclude);
			// left empty on purpose: no countries pinned to the top of the list
			preferredCountries_data = country_codes(preferredCountries_data);
			initialCountry_data = $.trim(String(initialCountry_data === undefined || initialCountry_data === null ? "" : initialCountry_data)).toLowerCase();
			if (initialCountry_data == "") { 
				initialCountry_data = "auto";
			}
			// A default country that is not in "Only Countries" left the field without a flag and an example number.
			if (onlyCountries_data.length && initialCountry_data != "auto" && $.inArray(initialCountry_data, onlyCountries_data) < 0) {
				initialCountry_data = onlyCountries_data[0];
			}
			if( field.data("auto") == "yes" ){
				initialCountry_data = "auto";
				var iti = field.intlTelInput({
					nationalMode: true,
					countrySearch: countrySearch,
					onlyCountries: onlyCountries_data,
					excludeCountries: exclude,
					initialCountry: initialCountry_data,
					preferredCountries: preferredCountries_data,
					utilsScript: elementor_tel.utilsScript,
					showSelectedDialCode: showDialCode,
					showFlags: showFlags,
					hiddenInput: () => ({ phone: input}),
					geoIpLookup: function(success, failure) {
						$.get("https://ipinfo.io", function() {}, "jsonp").always(function(resp) {
							var countryCode = (resp && resp.country) ? resp.country : "";
							success(countryCode);
						});
					},
				});	
			}else{
				var iti = field.intlTelInput({
					countrySearch: countrySearch,
					onlyCountries: onlyCountries_data,
					excludeCountries: exclude,
					initialCountry: initialCountry_data,
					preferredCountries: preferredCountries_data,
					utilsScript: elementor_tel.utilsScript,
					showSelectedDialCode: showDialCode,
					showFlags: showFlags,
					hiddenInput: () => ({ phone: input})
				});
			}
		}
		// phon us
		$("body").on('keypress','.elementor-field-telephone-us', function(e) {
			var key = e.charCode || e.keyCode || 0;
			var phone = $(this);
			if (phone.val().length === 0) {
			phone.val(phone.val() + '(');
			}
			// Auto-format- do not expose the mask as the user begins to type
			if (key !== 8 && key !== 9) {
			if (phone.val().length === 4) {
				phone.val(phone.val() + ')');
			}
			if (phone.val().length === 5) {
				phone.val(phone.val() + ' ');
			}
			if (phone.val().length === 9) {
				phone.val(phone.val() + '-');
			}
			// Ten digits is a full number: ignore further keys instead of overwriting the last digit.
			if (phone.val().length >= 14 && this.selectionStart === this.selectionEnd) {
				return false;
			}
			}
			// Digits only. A keypress without a character (Tab, Backspace in older browsers) and shortcuts pass.
			// The old test also let 96-105 through: on keypress those are the letters a to i, not the number pad.
			if (e.charCode === 0 || e.ctrlKey || e.metaKey) {
				return true;
			}
			return (key >= 48 && key <= 57);
		})
		.on('focus', function() {
			var phone = $(this);
			if (phone.val().length === 0) {
			phone.val('(');
			} else {
			var val = phone.val();
			phone.val('').val(val); // Ensure cursor remains at the end
			}
		})
		.on('blur', function() {
			var $phone = $(this);
			if ($phone.val() === '(') {
			$phone.val('');
			}
		});
		$("body").on("change",".elementor-field-telephone",function(){
			var content = $.trim($(this).val());
			var check_field = $(this).closest('.elementor-field-type-telephone').find('.phone_check');
			var number = $(this).intlTelInput("getNumber");
			$(this).next().attr("value",number);
			$(this).next().val(number);
			if( $(this).data("validation") == "yes" && content.length > 0 ) {
				var number = $(this).intlTelInput("getNumber");
				if ($(this).intlTelInput("isValidNumber")) { 
					check_field.attr("value","yes");
					check_field.val("yes");
					$(this).addClass('wpcf7-not-valid-blue').removeClass('wpcf7-not-valid-red').removeClass('wpcf7-not-valid');	
				}else{
					check_field.attr("value","no");
					check_field.val("no");
					$(this).addClass('wpcf7-not-valid-red').removeClass('wpcf7-not-valid-blue');
				}
			}
		})
		$("body").on("keyup",".elementor-field-telephone",function(){
			var check_field = $(this).closest('.elementor-field-type-telephone').find('.phone_check');
			var content = $.trim($(this).val());
			if( content.length == 0 ) {
				// an empty field is neither valid nor invalid (Tab into it, or pick a country first)
				check_field.attr("value","");
				check_field.val("");
				$(this).removeClass('wpcf7-not-valid-blue').removeClass('wpcf7-not-valid-red');
				return;
			}
			if( $(this).data("validation") == "yes"  ) {
				if ($(this).intlTelInput("isValidNumber")) { 
					check_field.attr("value","yes");
					check_field.val("yes");
					$(this).addClass('wpcf7-not-valid-blue').removeClass('wpcf7-not-valid-red').removeClass('wpcf7-not-valid');	
				}else{
					check_field.attr("value","no");
					check_field.val("no");
					$(this).addClass('wpcf7-not-valid-red').removeClass('wpcf7-not-valid-blue');
				}
			}
		})
		$("body").on("focus",".elementor-field-telephone",function(){
			$(this).removeClass('wpcf7-not-valid-blue').removeClass('wpcf7-not-valid-red');
		})
		// Elementor puts a field's error message inside the phone wrapper, which stretches the wrapper and
		// pushes the flag out of line. Move the message below the wrapper.
		$("body").on("error", "form", function(){
			$(this).find(".iti > .elementor-message").each(function(){
				$(this).insertAfter($(this).parent());
			});
		});
		document.addEventListener("countrychange", function() {
			$("input.elementor-field-telephone").change();
		});
	})
} )( jQuery );