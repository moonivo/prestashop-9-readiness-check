<?php
/**
 * PrestaShop's coding standard for the shipped code, as the Addons validator applies it
 * ("Standards"). Uses Image Map's dev vendor:
 *
 *   ../impro/vendor/bin/php-cs-fixer fix --config=dev/php-cs-fixer.php
 *
 * Dev tool, not shipped.
 */
require_once dirname(dirname(__DIR__)) . '/impro/vendor/autoload.php';

$finder = PhpCsFixer\Finder::create()
    ->in(dirname(__DIR__))
    ->exclude(['dev', 'vendor', 'node_modules', '.playwright-mcp'])
    ->name('*.php');

$config = new PrestaShop\CodingStandards\CsFixer\Config();
$rules = $config->getRules();
// The module loads on PHP 5.6: trailing commas only in arrays
$rules['trailing_comma_in_multiline'] = ['elements' => ['arrays']];
// The licence check wants the file docblock right under <?php, which this rule forbids
$rules['blank_line_after_opening_tag'] = false;
// PHP 5.6 has no constant visibility
$rules['modifier_keywords'] = ['elements' => ['property', 'method']];
unset($rules['visibility_required']);

return $config
    ->setRules($rules)
    ->setFinder($finder)
    ->setUsingCache(false);
