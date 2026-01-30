const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Read package.json
const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

// Get dependencies and devDependencies
const dependencies = packageJson.dependencies || {};
const devDependencies = packageJson.devDependencies || {};

// Function to get installed version of a package
const getInstalledVersion = (packageName) => {
  try {
    const pkgPath = path.join(__dirname, 'node_modules', packageName, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    return pkg.version;
  } catch (error) {
    return 'Not installed';
  }
};

// Function to run a command and capture output
const runCommand = (command) => {
  try {
    return execSync(command, { encoding: 'utf-8' });
  } catch (error) {
    return `Error running ${command}: ${error.message}`;
  }
};

// 1. List all dependencies with specified and installed versions
console.log('=== Dependencies ===');
Object.keys(dependencies).forEach((pkg) => {
  const specifiedVersion = dependencies[pkg];
  const installedVersion = getInstalledVersion(pkg);
  console.log(`${pkg}: Specified: ${specifiedVersion}, Installed: ${installedVersion}`);
});

console.log('\n=== Dev Dependencies ===');
Object.keys(devDependencies).forEach((pkg) => {
  const specifiedVersion = devDependencies[pkg];
  const installedVersion = getInstalledVersion(pkg);
  console.log(`${pkg}: Specified: ${specifiedVersion}, Installed: ${installedVersion}`);
});

// 2. Check for outdated packages
console.log('\n=== Outdated Packages ===');
const outdated = runCommand('npm outdated');
console.log(outdated || 'All packages are up to date.');

// 3. Check for extraneous packages
console.log('\n=== Extraneous Packages ===');
const npmList = runCommand('npm list --depth=0');
const extraneous = npmList
  .split('\n')
  .filter(line => line.includes('extraneous'))
  .map(line => line.trim());
console.log(extraneous.length > 0 ? extraneous.join('\n') : 'No extraneous packages found.');

// 4. Check for dependency conflicts (multiple versions of the same package)
console.log('\n=== Checking for Dependency Conflicts ===');
const checkConflicts = (packageName) => {
  const result = runCommand(`npm ls ${packageName}`);
  console.log(`\nDependency tree for ${packageName}:\n${result}`);
};

// Key packages to check for conflicts
const keyPackages = ['lucide-react', 'react', 'react-dom', 'next'];
keyPackages.forEach(checkConflicts);

// 5. Verify lucide-react icons
console.log('\n=== Verifying lucide-react Icons ===');
const lucideIcons = [
  'MapPin', 'Users', 'Leaf', 'Calendar', 'Star', 'TrendingUp', 'MessageSquare', 'Globe',
  'Heart', 'Zap', 'Shield', 'BarChart3', 'ArrowLeft', 'Clock', 'DollarSign', 'Target',
  'CheckCircle', 'AlertCircle', 'Mountain', 'Waves', 'Building', 'Camera', 'TreePine',
  'Sparkles', 'Compass', 'Feather', 'Sun', 'Moon', 'Wind', 'Car', 'Taxi', 'Bus', 'Train',
  'Menu', 'X'
];

try {
  const lucide = require('lucide-react');
  lucideIcons.forEach((icon) => {
    if (lucide[icon]) {
      console.log(`${icon}: Available`);
    } else {
      console.log(`${icon}: NOT AVAILABLE`);
    }
  });
} catch (error) {
  console.log('Error loading lucide-react:', error.message);
}

// 6. Save results to a file
const output = `
=== Dependency Report ===
Generated on: ${new Date().toLocaleString()}

${'=== Dependencies ===\n' + Object.keys(dependencies).map(pkg => `${pkg}: Specified: ${dependencies[pkg]}, Installed: ${getInstalledVersion(pkg)}`).join('\n')}

${'=== Dev Dependencies ===\n' + Object.keys(devDependencies).map(pkg => `${pkg}: Specified: ${devDependencies[pkg]}, Installed: ${getInstalledVersion(pkg)}`).join('\n')}

${'=== Outdated Packages ===\n' + (outdated || 'All packages are up to date.')}

${'=== Extraneous Packages ===\n' + (extraneous.length > 0 ? extraneous.join('\n') : 'No extraneous packages found.')}

${'=== lucide-react Icons ===\n' + lucideIcons.map(icon => `${icon}: ${lucide[icon] ? 'Available' : 'NOT AVAILABLE'}`).join('\n')}
`;

fs.writeFileSync('dependency-report.txt', output, 'utf-8');
console.log('\nDependency report saved to dependency-report.txt');