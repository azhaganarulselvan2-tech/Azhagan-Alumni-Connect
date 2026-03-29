import zipfile
import xml.etree.ElementTree as ET

try:
    doc_path = 'SRM_Ramapuram_Department_Roadmap (1).docx'
    
    print('=== Extracting Hyperlinks from DOCX ===\n')
    
    # Extract relationships
    with zipfile.ZipFile(doc_path, 'r') as zip_ref:
        rels_xml = zip_ref.read('word/_rels/document.xml.rels').decode('utf-8')
        doc_xml = zip_ref.read('word/document.xml').decode('utf-8')
        
    # Parse relationships
    root = ET.fromstring(rels_xml)
    
    links = {}
    ns = {'r': 'http://schemas.openxmlformats.org/package/2006/relationships'}
    
    for rel in root.findall('.//r:Relationship', ns):
        rel_type = rel.get('Type')
        if 'hyperlink' in rel_type:
            rel_id = rel.get('Id')
            url = rel.get('Target')
            print(f'Link ID: {rel_id} -> URL: {url}')
            links[rel_id] = url
    
    print(f'\nTotal hyperlinks found: {len(links)}')
    
    # Parse document to find hyperlink text
    print('\n=== Hyperlink Texts ===\n')
    doc_root = ET.fromstring(doc_xml)
    ns_w = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
    
    hyperlink_data = []
    for hyperlink in doc_root.findall('.//w:hyperlink', ns_w):
        rid = hyperlink.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
        
        # Get text from runs
        text_parts = []
        for t in hyperlink.findall('.//w:t', ns_w):
            if t.text:
                text_parts.append(t.text)
        
        text = ''.join(text_parts)
        
        if rid and rid in links:
            url = links[rid]
            print(f'Text: "{text}" -> URL: {url}')
            hyperlink_data.append({'text': text.strip(), 'url': url})
        else:
            print(f'Text: "{text}" -> URL: (External or not found)')
    
    # Save to JSON for easy integration
    import json
    with open('extracted_links.json', 'w') as f:
        json.dump(hyperlink_data, f, indent=2)
    
    print(f'\n✓ Extracted {len(hyperlink_data)} hyperlinks saved to extracted_links.json')

except Exception as e:
    print(f'Error: {e}')
    import traceback
    traceback.print_exc()
