{
  pkgs,
  lib,
  config,
  inputs,
  ...
}:

{
  # https://devenv.sh/languages/
  # languages.rust.enable = true;
  languages.javascript = {
    enable = true;
    npm.enable = true;
    npm.install.enable = true;
  };
  services.tailscale.funnel = {
    enable = true;
    target = "localhost:3000"; # Replace with your app's host:port
  };

  git-hooks.hooks.eslint.enable = true;
  # https://devenv.sh/git-hooks/
  # git-hooks.hooks.shellcheck.enable = true;

  # See full reference at https://devenv.sh/reference/options/
}
