import JSZip from 'jszip';
import { saveAs } from 'file-saver';

/**
 * Download a component with all its files
 * @param {string} componentId - The component identifier
 * @param {object} componentDoc - Component documentation object
 */
export async function downloadComponent(componentId, componentDoc) {
  try {
    const zip = new JSZip();
    const componentFolder = zip.folder(componentId);

    // Add README.md
    const readme = generateReadme(componentDoc);
    componentFolder.file('README.md', readme);

    // Add package.json
    const packageJson = generatePackageJson(componentDoc);
    componentFolder.file('package.json', JSON.stringify(packageJson, null, 2));

    // Fetch and add component files
    for (const file of componentDoc.files) {
      try {
        const response = await fetch(file.path);
        if (response.ok) {
          const content = await response.text();
          const fileName = file.path.split('/').pop();
          componentFolder.file(fileName, content);
        } else {
          console.warn(`Could not fetch ${file.path}`);
        }
      } catch (error) {
        console.error(`Error fetching ${file.path}:`, error);
      }
    }

    // Add usage example
    const exampleFile = generateUsageExample(componentDoc);
    componentFolder.file('Example.jsx', exampleFile);

    // Add installation script
    const installScript = generateInstallScript(componentDoc);
    componentFolder.file('install.sh', installScript);

    // Generate and download zip
    const blob = await zip.generateAsync({ type: 'blob' });
    saveAs(blob, `${componentId}-component.zip`);

    return { success: true, message: 'Component downloaded successfully!' };
  } catch (error) {
    console.error('Download error:', error);
    return { success: false, message: 'Failed to download component' };
  }
}

/**
 * Generate README.md content
 */
function generateReadme(doc) {
  return `# ${doc.name}

${doc.description}

## 📦 Category
${doc.category}

## ✨ Features
${doc.features.map(f => `- ${f}`).join('\n')}

## 📥 Installation

\`\`\`bash
${doc.installation}
\`\`\`

## 🚀 Usage

\`\`\`jsx
${doc.usage}
\`\`\`

## 🎨 Props

${doc.props && doc.props.length > 0 ? 
  `| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
${doc.props.map(p => `| ${p.name} | ${p.type} | ${p.required ? '✓' : '-'} | ${p.default || '-'} | ${p.description} |`).join('\n')}` 
  : 'This component has no props.'}

## 🎭 Customization

\`\`\`jsx
${doc.customization}
\`\`\`

## 📁 Files Included

${doc.files.map(f => `- **${f.name}**: ${f.description}`).join('\n')}

## 📋 Dependencies

\`\`\`json
${doc.dependencies.map(d => `"${d}": "latest"`).join(',\n')}
\`\`\`

## 📄 License
${doc.license}

## 🔖 Version
${doc.version}

---

Made with ❤️ by Component Showcase
`;
}

/**
 * Generate package.json
 */
function generatePackageJson(doc) {
  const deps = {};
  doc.dependencies.forEach(dep => {
    deps[dep] = 'latest';
  });

  return {
    name: doc.name.toLowerCase().replace(/\s+/g, '-'),
    version: doc.version,
    description: doc.description,
    main: doc.files[0].name,
    dependencies: deps,
    keywords: [doc.category, 'react', 'component', 'ui'],
    license: doc.license,
    author: 'Component Showcase'
  };
}

/**
 * Generate usage example file
 */
function generateUsageExample(doc) {
  return `import React from 'react';
${doc.usage}

export default App;

/**
 * ${doc.name} - Usage Example
 * 
 * This example demonstrates how to use the ${doc.name} component.
 * 
 * Features demonstrated:
${doc.features.slice(0, 5).map(f => ` * - ${f}`).join('\n')}
 * 
 * For full documentation, see README.md
 */
`;
}

/**
 * Generate installation script
 */
function generateInstallScript(doc) {
  return `#!/bin/bash
# Installation script for ${doc.name}

echo "📦 Installing ${doc.name}..."
echo "================================"

# Install dependencies
echo "Installing dependencies..."
${doc.installation}

echo ""
echo "✅ Installation complete!"
echo ""
echo "📚 Next steps:"
echo "1. Copy the component files to your project"
echo "2. Import and use the component (see Example.jsx)"
echo "3. Customize as needed (see README.md)"
echo ""
echo "Happy coding! 🚀"
`;
}

/**
 * Download component source code as text
 */
export function downloadSourceCode(filename, content) {
  const blob = new Blob([content], { type: 'text/plain' });
  saveAs(blob, filename);
}

/**
 * Copy code to clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return { success: true, message: 'Copied to clipboard!' };
  } catch (error) {
    console.error('Copy error:', error);
    return { success: false, message: 'Failed to copy' };
  }
}
