# `@forge/fontsource`

This package adapts font packages already selected by an authored project's ordinary
`package.json` and lockfile into Forge's generic `FontArtifactRef` value.

```xml
<import module="@forge/fontsource@1" as="fontsource"/>
<fontsource:Face
  id="inter"
  package="@fontsource-variable/inter"
  weight="700"
  style="normal"
/>
```

The official `@forge/forge` Distribution supplies this adapter as an ordinary versioned dependency.
A custom Distribution can depend on it the same way. Install only the font families the project
actually uses in that project's `package.json`; its lockfile owns their versions. The adapter contains
no font catalog and no bundled family dependencies. It reads `metadata.json`, CSS and font files from
installed packages without executing their code. Other npm font packages and project-owned files can
be declared directly through `@forge/media@1` `Font` and `FontStack` surfaces.
