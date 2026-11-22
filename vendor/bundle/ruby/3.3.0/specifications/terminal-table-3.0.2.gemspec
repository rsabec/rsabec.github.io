# -*- encoding: utf-8 -*-
# stub: terminal-table 3.0.2 ruby lib

Gem::Specification.new do |s|
  s.name = "terminal-table".freeze
  s.version = "3.0.2".freeze

  s.required_rubygems_version = Gem::Requirement.new(">= 0".freeze) if s.respond_to? :required_rubygems_version=
  s.require_paths = ["lib".freeze]
  s.authors = ["TJ Holowaychuk".freeze, "Scott J. Goldman".freeze]
  s.date = "2021-09-19"
  s.email = ["tj@vision-media.ca".freeze]
  s.homepage = "https://github.com/tj/terminal-table".freeze
  s.licenses = ["MIT".freeze]
  s.rubygems_version = "3.2.3".freeze
  s.summary = "Simple, feature rich ascii table generation library".freeze

  s.installed_by_version = "4.1.0".freeze

  s.specification_version = 4

  s.add_development_dependency("bundler".freeze, ["~> 2".freeze])
  s.add_development_dependency("rake".freeze, ["~> 13.0".freeze])
  s.add_development_dependency("rspec".freeze, [">= 3.0".freeze])
  s.add_development_dependency("term-ansicolor".freeze, [">= 0".freeze])
  s.add_development_dependency("pry".freeze, [">= 0".freeze])
  s.add_runtime_dependency("unicode-display_width".freeze, [">= 1.1.1".freeze, "< 3".freeze])
end
