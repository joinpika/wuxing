import os
import re

def apply_summary(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to find el-table tags
    # This is a simplification and might need adjustment for complex nested attributes
    # We look for <el-table ... >
    # Non-greedy match until >
    
    def replacer(match):
        tag_content = match.group(0)
        
        # Check if show-summary is present
        if 'show-summary' not in tag_content:
            return tag_content
            
        # Check if summary-method is present
        if re.search(r'[:]?summary-method\s*=\s*"[^"]*"', tag_content):
            # Replace existing summary-method
            new_tag = re.sub(r'([:]?summary-method\s*=\s*)"[^"]*"', r':summary-method="getTableSummaries"', tag_content)
            return new_tag
        else:
            # Add summary-method
            # Insert before the closing > or />
            # We can just append it after show-summary
            new_tag = tag_content.replace('show-summary', 'show-summary :summary-method="getTableSummaries"')
            return new_tag

    # Match <el-table ... > 
    # capturing the whole tag opening
    # modifying regex to handle multiline attributes
    
    # Simple regex that assumes el-table opening tag ends with >
    # It might fail if > is inside an attribute value, but rare for el-table
    new_content = re.sub(r'<el-table[^>]*>', replacer, content, flags=re.DOTALL)
    
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        return True
    return False

if __name__ == '__main__':
    target_dir = 'src/views'
    # For testing, we can override target_dir or just run on specific file
    import sys
    if len(sys.argv) > 1:
        target_path = sys.argv[1]
        if os.path.isfile(target_path):
            if apply_summary(target_path):
                print(f"Updated {target_path}")
            else:
                print(f"No changes for {target_path}")
        else:
            # Directory walk
            for root, dirs, files in os.walk(target_path):
                for file in files:
                    if file.endswith('.vue'):
                        full_path = os.path.join(root, file)
                        if apply_summary(full_path):
                            print(f"Updated {full_path}")
    else:
        print("Usage: python apply_summary.py <file_or_directory>")
