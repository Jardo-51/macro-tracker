{
  description = "Vue.js app dev environment with pnpm";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";
    # Pinned to the nixpkgs revision (from nixos-unstable) whose playwright-driver
    # is 1.64.1, so the bundled browsers match the npm @playwright/test@1.64.1.
    # Keep in sync with package.json — `pnpm check:playwright-pin` guards it.
    nixpkgs-playwright.url = "github:NixOS/nixpkgs/2786a2a72088ecf32aea5b3ec52099e6a7cff78f";
  };

  outputs = { self, nixpkgs, nixpkgs-playwright }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = f:
        nixpkgs.lib.genAttrs systems (system: f {
          pkgs = import nixpkgs { inherit system; };
          pkgsPlaywright = import nixpkgs-playwright { inherit system; };
        });
    in {

      devShells = forAllSystems ({ pkgs, pkgsPlaywright }:
        let
          # WebKit is left out: the tests don't use it, and it isn't in the
          # binary cache, so including it means a large local build.
          playwrightBrowsers = pkgsPlaywright.playwright-driver.selectBrowsers {
            withWebkit = false;
          };
        in {
        default = pkgs.mkShell {
          buildInputs = [
            pkgs.nodejs
            pkgs.pnpm
          ];

          shellHook = ''
            echo "Node.js version: $(node -v)"
            echo "pnpm version: $(pnpm -v)"
          '';
        };

        playwright = pkgs.mkShell {
          buildInputs = [
            pkgs.nodejs
            pkgs.pnpm
          ];
          nativeBuildInputs = [ playwrightBrowsers ];
          shellHook = ''
            export PLAYWRIGHT_BROWSERS_PATH=${playwrightBrowsers}
            export PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=true
          '';
        };
      });

    };
}
