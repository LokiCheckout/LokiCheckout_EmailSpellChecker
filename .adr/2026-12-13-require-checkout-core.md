# Declare the checkout validator dependency

- Date: 2026-12-13
- Status: Accepted

## Context
The layout in `view/frontend/layout/loki_checkout_script.xml` overrides a validator block defined by Loki Checkout Core.

## Decision
Require `loki-checkout/magento2-core` 2.x in `composer.json` and sequence this module after `LokiCheckout_Core` in `etc/module.xml`.

## Consequences
Composer resolves Core during installation. Magento loads the override after Core when both modules are enabled.
