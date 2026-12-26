import test from 'node:test';import assert from 'node:assert/strict';
import{ARAB_COUNTRIES,isArabCountry,countryFlag}from'../scripts/lib/country.mjs';
test('lists 22 Arab countries with flags',()=>{assert.equal(ARAB_COUNTRIES.length,22);assert.equal(isArabCountry('Egypt'),true);assert.equal(isArabCountry('France'),false);assert.equal(countryFlag('Egypt'),'🇪🇬');assert.equal(countryFlag('Nowhere'),'');});
