"""rebuild_site.py - rebuild SOW-HTML from the project documents. Pure Python (no bash needed).
1) sync-site.py copies the finished document sets named in site-sections.json into the site and adds their cards;
2) the skill's build_documents_site.py builds SOW-HTML/Delivery from site-manifest.json and checks every link.
Set SKILLS_DIR when the skills folder is not at the default place."""
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SKILLS = os.environ.get('SKILLS_DIR', r'D:/Saurabh Verma/NewPresales/Skills/Project-Skills')
env = dict(os.environ, PYTHONIOENCODING='utf8')
os.chdir(ROOT)
for cmd in ([sys.executable, os.path.join(HERE, 'sync-site.py'), '.', 'SOW-HTML'],
            [sys.executable, '-I', os.path.join(SKILLS, 'publish-releases-site', 'scripts', 'build_documents_site.py'), '--project', '.', '--manifest', 'site-manifest.json',
             '--render-md', os.path.join(SKILLS, 'create-epic-lld', 'scripts', 'render_md.py')]):
    if subprocess.run(cmd, env=env).returncode:
        sys.exit('REBUILD-FAILED')
print('REBUILD-DONE')
