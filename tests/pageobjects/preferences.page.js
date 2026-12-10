import Page from 'wdio-mediawiki/Page.js';
import { waitForModuleState } from 'wdio-mediawiki/Util.js';

class PreferencesPage extends Page {
	get saveButton() {
		return $( '#prefcontrol button' );
	}

	get successMessage() {
		return $( '.mw-notification-type-info' );
	}

	get languageField() {
		return $( '.oo-ui-fieldLayout-field:has(#mw-input-wplanguage)' );
	}

	get languageInput() {
		return this.languageField.$( '.cdx-lookup input' );
	}

	get languageSelect() {
		return $( '#mw-input-wplanguage' );
	}

	get timezoneDropdown() {
		return $( '#wpTimeCorrection .oo-ui-dropdownWidget-handle' );
	}

	get localTime() {
		return $( '#wpLocalTime' );
	}

	get bodyElement() {
		return $( 'body' );
	}

	get htmlElement() {
		return $( 'html' );
	}

	skinRadio( skin ) {
		return $( `#mw-prefsection-rendering input[type="radio"][value="${ skin }"]` );
	}

	dateFormatRadio( format ) {
		return $( `#mw-prefsection-rendering input[type="radio"][value="${ format }"]` );
	}

	languageOption( label ) {
		return this.languageField.$( `.cdx-menu-item=${ label }` );
	}

	timezoneOption( zone ) {
		return $( `.oo-ui-menuOptionWidget=${ zone }` );
	}

	async open( section ) {
		await super.openTitle( 'Special:Preferences', {}, `mw-prefsection-${ section }` );
		await waitForModuleState( 'mediawiki.special.preferences.ooui' );
	}

	async choose( element ) {
		await element.waitForExist();
		await browser.waitUntil( async () => browser.execute( ( el ) => {
			el.scrollIntoView( { block: 'center' } );
			const box = el.getBoundingClientRect();
			const bar = document.querySelector( '.mw-htmlform-submit-buttons' );
			const limit = bar ? bar.getBoundingClientRect().top : window.innerHeight;
			return box.height > 0 && box.top >= 0 && box.bottom <= limit;
		}, await element ), { timeoutMsg: 'Preference control stayed under the sticky save bar' } );
		await element.click();
	}

	async save() {
		await this.saveButton.waitForClickable();
		await this.saveButton.click();
		await this.successMessage.waitForDisplayed( { timeout: 20000 } );
	}

	async setSkin( skin ) {
		await this.open( 'rendering' );
		await this.choose( this.skinRadio( skin ) );
		await this.save();
	}

	async setLanguage( code, name ) {
		const label = `${ code } · ${ name }`;
		await this.open( 'personal' );
		await this.languageInput.waitForDisplayed();
		await this.choose( this.languageInput );
		await this.languageInput.setValue( name );
		await this.languageOption( label ).waitForDisplayed( { timeout: 20000 } );
		await this.languageOption( label ).scrollIntoView( { block: 'center' } );
		await this.languageOption( label ).click();
		await browser.waitUntil( async () => await this.languageSelect.getValue() === code );
		await browser.keys( 'Tab' );
		await this.languageOption( label ).waitForDisplayed( { reverse: true } );
		await this.save();
	}

	async setDateFormatAndTimezone( format, zone ) {
		await this.open( 'rendering' );
		await this.choose( this.dateFormatRadio( format ) );
		await this.choose( this.timezoneDropdown );
		await this.timezoneOption( zone ).waitForDisplayed();
		await this.timezoneOption( zone ).click();
		await this.save();
	}

	async getUserOption( name ) {
		return browser.execute( ( optionName ) => mw.user.options.get( optionName ), name );
	}
}

export default new PreferencesPage();
