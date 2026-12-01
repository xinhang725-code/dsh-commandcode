# Third-Party Notices

`dsh-commandcode` incorporates or adapts components from the following open-source projects:

1. **dsh-opencode-go** (MIT License)
   - Upstream: https://github.com/Duskriver/dsh-opencode-go
   - Used as the architectural, UI, and interaction design reference for DeepSeek Harness plugin integration.

2. **pi-commandcode-provider** (MIT License)
   - Upstream: https://github.com/CommandCodeAI/pi-commandcode-provider
   - Referenced for Command Code Provider API model endpoint routing conventions and `x-cmd-zdr` support.

3. **@earendil-works/pi-ai**, **@earendil-works/pi-telemetry**, **@earendil-works/pi-schema** (MIT License)
   - Bundled into `lib/index.js` for OpenAI/Anthropic streaming protocol translation.
   - Upstream license text is shipped at [`scripts/licenses/pi-1.5.0-LICENSE`](scripts/licenses/pi-1.5.0-LICENSE) and included in `lib/vendor-licenses.txt` generated during build.
