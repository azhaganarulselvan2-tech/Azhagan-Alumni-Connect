import zipfile
import xml.etree.ElementTree as ET
import json

try:
    doc_path = 'SRM_Ramapuram_Department_Roadmap (1).docx'
    
    print('=== Extracting Courses with URLs ===\n')
    
    # Extract document
    with zipfile.ZipFile(doc_path, 'r') as zip_ref:
        doc_xml = zip_ref.read('word/document.xml').decode('utf-8')
        
    # Parse document
    doc_root = ET.fromstring(doc_xml)
    ns_w = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    
    # Extract all text
    all_text = []
    paragraphs = doc_root.findall('.//w:p', ns_w)
    
    for para in paragraphs[20:]:  # Skip header
        text_parts = []
        for t in para.findall('.//w:t', ns_w):
            if t.text:
                text_parts.append(t.text)
        
        text = ''.join(text_parts).strip()
        if text:
            all_text.append(text)
    
    # Parse structured data
    courses_by_dept = {}
    current_dept = None
    current_phase = None
    current_course = {}
    phase_sequence = ['Foundation', 'Core Specialization', 'Advanced & Cloud', 'Capstone & Certification']
    
    i = 0
    while i < len(all_text):
        line = all_text[i]
        
        # Department header
        if 'Engineering' in line or line.startswith('Department'):
            parts = line.split('(')
            if parts:
                current_dept = parts[0].strip()
                if current_dept not in courses_by_dept:
                    courses_by_dept[current_dept] = {}
                print(f'\n=== {current_dept} ===')
        
        # Phase/Level
        elif line in phase_sequence:
            current_phase = line
            if current_dept and current_phase not in courses_by_dept[current_dept]:
                courses_by_dept[current_dept][current_phase] = []
            print(f'\n{current_phase}:')
        
        # Check if next line is a URL (starts with https://)  
        elif i + 1 < len(all_text) and all_text[i + 1].startswith('https://'):
            # This line is a course name
            course_name = line
            url = all_text[i + 1]
            
            if current_dept and current_phase:
                course_entry = {
                    'title': course_name,
                    'url': url
                }
                courses_by_dept[current_dept][current_phase].append(course_entry)
                print(f'  - {course_name} -> {url}')
            
            i += 1  # Skip the URL line in next iteration
        
        i += 1
    
    # Save to JSON
    with open('courses_with_urls.json', 'w') as f:
        json.dump(courses_by_dept, f, indent=2)
    
    print(f'\n✓ Extracted courses saved to courses_with_urls.json')

except Exception as e:
    print(f'Error: {e}')
    import traceback
    traceback.print_exc()
