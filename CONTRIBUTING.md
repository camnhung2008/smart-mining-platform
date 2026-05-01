# Contributing to Smart Mining Sustainability Platform

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the best solution for the project
- Help others learn and grow

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, Python/Node versions)

### Suggesting Features

1. Check if the feature has been requested
2. Create a feature request issue with:
   - Clear use case
   - Proposed solution
   - Alternative solutions considered
   - Mockups/diagrams if applicable

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages: `git commit -m 'Add amazing feature'`
6. Push to your fork: `git push origin feature/amazing-feature`
7. Open a Pull Request

## Development Setup

See [QUICKSTART.md](docs/QUICKSTART.md) for setup instructions.

## Coding Standards

### Python (Backend)

```python
# Follow PEP 8
# Use meaningful variable names
# Add docstrings to functions
# Keep functions focused and small

def calculate_safety_score(methane, oxygen):
    """
    Calculate mine safety score based on sensor readings.

    Args:
        methane (float): Methane percentage
        oxygen (float): Oxygen percentage

    Returns:
        float: Safety score (0-100)
    """
    # Implementation
```

### JavaScript (Frontend)

```javascript
// Use ES6+ features
// Follow React best practices
// Component names in PascalCase
// Meaningful prop names

const SensorCard = ({ sensor, value, unit, status }) => {
  // Component implementation
};
```

### File Organization

- Keep files focused on single responsibility
- Group related functionality
- Use clear, descriptive names

## Testing

### Backend Tests

```bash
cd backend
python -m pytest tests/
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Commit Message Guidelines

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code formatting
- `refactor`: Code restructuring
- `test`: Test additions/changes
- `chore`: Build/tooling changes

**Examples:**

```
feat(api): add carbon footprint calculation endpoint

fix(ui): resolve chart rendering issue on mobile

docs(readme): update installation instructions
```

## Review Process

1. Maintainers review PR within 3-5 days
2. Address feedback and comments
3. Once approved, PR will be merged
4. Contributor will be added to credits

## Areas for Contribution

### High Priority

- [ ] Real IoT sensor integration
- [ ] User authentication system
- [ ] Data export functionality
- [ ] Mobile app development

### Medium Priority

- [ ] Additional ML models
- [ ] Enhanced visualizations
- [ ] Performance optimizations
- [ ] Internationalization (i18n)

### Good First Issues

- [ ] UI/UX improvements
- [ ] Documentation enhancements
- [ ] Test coverage
- [ ] Bug fixes

## Questions?

- Open a discussion in GitHub Discussions
- Create an issue with the "question" label
- Reach out to maintainers

## Recognition

Contributors will be:

- Listed in README.md
- Mentioned in release notes
- Added to GitHub contributors page

Thank you for helping make mining operations safer and more sustainable! 🌍
