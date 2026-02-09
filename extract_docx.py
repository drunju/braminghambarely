import zipfile
import xml.etree.ElementTree as ET
import os

docx_path = "Bramingham json.docx"
if not os.path.exists(docx_path):
    print(f"File not found: {docx_path}")
else:
    try:
        with zipfile.ZipFile(docx_path, 'r') as zip_ref:
            xml_content = zip_ref.read('word/document.xml')
            tree = ET.fromstring(xml_content)
            namespace = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            texts = [node.text for node in tree.findall('.//w:t', namespace) if node.text]
            print("\n".join(texts))
    except Exception as e:
        print(f"Error: {e}")
