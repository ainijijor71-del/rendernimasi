# temaram-render

Render farm GitHub Actions untuk film TEMARAM (engine siluet-horor).
Workflow `render`: 4 runner paralel, tiap runner me-render sebagian adegan
(`render.py WORKER 4`), hasil `seg/*.mp4` diunduh sebagai artifact lalu
dirakit + dimux dengan narasi di mesin lokal.

Versi Playwright (1.66.1) dipin sama dengan render lokal; font dipasang
dari apt (keluarga yang sama: Open Sans, Anonymous Pro, TeX Gyre Bonum)
supaya visual tidak berubah.
