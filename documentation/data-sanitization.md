# Customer data sanitization

Register `CUSTOMER_PLUGIN_DATA_SANITIZER` in the customer script's `initCode.js`, alongside its existing
`CUSTOMER_PLUGIN_USER_LOOKUP`. The lookup collects data; the sanitizer runs after the core `createUser`
flow has assembled the user, including library defaults such as URL, referrer and user agent.

```javascript
Breinify.plugins._addCustomization(
    Breinify.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_DATA_SANITIZER,
    {
        sanitizeUser: function (user) {
            delete user.email;
            if (user.additional) {
                delete user.additional.customSensitiveField;
            }
            return user;
        }
    }
);
```

The public entry point is `Breinify.UTL.user.sanitize(user, decision)`. Normal API calls invoke it
automatically after user assembly. It receives a copy, accepts any customer-specific field transformation,
and reapplies the operation's consent restrictions afterward. Sanitizing data does not grant permission
to collect, send or store it. A customer lookup still needs to respect its provided permissions when
performing its own reads or requests.

All methods are optional and synchronous:

| Customization method | Input and invocation |
| --- | --- |
| `sanitizeUser(user)` | Completed API user, including defaults. Also applied after service payload/user merging, before delayed-activity user storage, and to top-level users at dispatch. Queued users may contain fewer fields than the eventual API user. |
| `sanitizeReferrerHistory(history)` | Referrer-history object with `sessionId`, `entryUrl`, `entryReferrer`, `lastUrl`, and `distance`, before storage/reuse. Existing history is sanitized again, and sanitized URLs are used for navigation comparisons. Preserve the metadata and required URL fields, or return `null` to discard the history. |
| `sanitizeActivityTags(tags)` | Activity tags, including generated page fields, before transmission or delayed storage. |

Return the modified object or a replacement plain object. Missing methods preserve existing behavior.
Returning `null`, returning a non-object (including a Promise or `undefined`), or throwing rejects that
data: user/tag rejection stops the request or queue operation; history rejection clears managed referrer
history. Exceptions and original values are not logged. The sanitizer must be idempotent because data
can pass through storage, assembly and dispatch boundaries more than once.

The final user hook alone cannot sanitize history already written before user assembly or independently
supplied activity tags. Implement the other methods when the customer's requirements cover those paths.
Register before activity modules start. This does not rewrite the browser address, navigation links,
recommendation product URLs, arbitrary custom storage, previously sent records, or server access logs.
Existing delayed records are sanitized on dispatch; registration alone does not migrate all stored data.

Customer-specific URL parsing and parameter policies belong in `initCode.js`; the API library contains
no customer URL denylist. Publish the API-library support before generating a customer script that uses
this customization.
