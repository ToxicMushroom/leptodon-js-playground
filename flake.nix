{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { nixpkgs, flake-utils, ... }:
    flake-utils.lib.eachDefaultSystem (system:
      let pkgs = nixpkgs.legacyPackages.${system}; in {
        devShells.default = pkgs.mkShell {
          packages = with pkgs; [
            # Rust
            rustup
            cargo-make
            wasm-pack
            wasm-bindgen-cli_0_2_127
            binaryen # wasm-opt

            # JS
            nodejs_24
            pnpm
          ];
        };
      });
}