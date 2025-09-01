import React from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
import pdfStyles from './pdfStyles';

export default function PortfolioPDF({ userProfile = {} }) {
  const portfolio = userProfile.portfolio || {};
  const projects = Array.isArray(portfolio.projects) ? portfolio.projects : [];
  const skills = Array.isArray(portfolio.allSkills) ? portfolio.allSkills : [];
  const socialLinks = portfolio.socialLinks || {};

  const safeText = (text) => (text ? String(text) : '');

  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        {/* Header Section */}
        <View style={pdfStyles.headerContainer}>
          <Text style={pdfStyles.header}>{safeText(portfolio.name) || 'Your Name'}</Text>
          <Text style={pdfStyles.role}>{safeText(portfolio.title) || 'Professional Title'}</Text>

          {/* Contact info */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8, flexWrap: 'wrap' }}>
            {[portfolio.email, portfolio.phone, portfolio.location].filter(Boolean).map((info, index, array) => (
              <Text key={index} style={pdfStyles.contactInfo}>
                {safeText(info)}{index < array.length - 1 ? ' • ' : ''}
              </Text>
            ))}
          </View>
        </View>

        {/* Two-column layout */}
        <View style={pdfStyles.twoColumn}>
          {/* Left Column */}
          <View style={pdfStyles.leftColumn}>
            {/* About Me Section */}
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.sectionTitle}>ABOUT ME</Text>
              <Text style={pdfStyles.text}>
                {safeText(portfolio.bio) || 'Passionate professional with expertise in various technologies and a strong drive for creating innovative solutions.'}
              </Text>
            </View>

            <View style={pdfStyles.divider} />

            {/* Projects Section */}
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.sectionTitle}>PROJECTS</Text>
              <View style={pdfStyles.projectsGrid}>
                {projects.length > 0 ? projects.map((project, i) => (
                  <View key={i} style={pdfStyles.projectCard}>
                    <Text style={pdfStyles.projectTitle}>{safeText(project.name)}</Text>
                    <Text style={pdfStyles.projectDesc}>{safeText(project.description)}</Text>
                    {Array.isArray(project.tags) && project.tags.length > 0 && (
                      <Text style={pdfStyles.projectTags}>
                        Technologies: {project.tags.map(tag => safeText(tag)).join(', ')}
                      </Text>
                    )}
                  </View>
                )) : (
                  <Text style={pdfStyles.text}>No projects available</Text>
                )}
              </View>
            </View>
          </View>

          {/* Right Column */}
          <View style={pdfStyles.rightColumn}>
            {/* Skills Section */}
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.sectionTitle}>SKILLS</Text>
              <View style={pdfStyles.skillsContainer}>
                {skills.length > 0 ? skills.map((skill, i) => (
                  <View key={i} style={{ marginBottom: 6 }}>
                    <Text style={pdfStyles.skillBox}>{safeText(skill.name)}</Text>
                    {skill.level && <Text style={pdfStyles.skillLevel}>Proficiency: {safeText(skill.level)}%</Text>}
                  </View>
                )) : (
                  <Text style={pdfStyles.smallText}>No skills added yet</Text>
                )}
              </View>
            </View>

            <View style={pdfStyles.divider} />

            {/* Social Links */}
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.sectionTitle}>SOCIAL</Text>
              {Object.entries(socialLinks).filter(([_, url]) => url).length > 0 ? (
                Object.entries(socialLinks).map(([platform, url]) => url && (
                  <Text key={platform} style={pdfStyles.socialLink}>
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}: {safeText(url)}
                  </Text>
                ))
              ) : (
                <Text style={pdfStyles.smallText}>No social links added</Text>
              )}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
