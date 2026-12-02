/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CommunityExplorer } from './components/CommunityExplorer';
import { HappeningsFooter } from './components/HappeningsFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramShowcase } from './components/ProgramShowcase';
import { RegistrationModal, type ModalMode } from './components/RegistrationModal';
import type { CourseCategory, PPLCourse, PPLUpcomingDate } from './data/pplData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('register');
  const [modalCategory, setModalCategory] = useState<CourseCategory | 'All'>('All');
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | undefined>(undefined);

  const handleOpenRegister = (
    mode: ModalMode = 'register',
    options?: { category?: CourseCategory; courseId?: string }
  ) => {
    setModalMode(mode);
    setModalCategory(options?.category ?? 'All');
    setPreselectedCourseId(options?.courseId);
    setModalOpen(true);
  };

  const handleSelectCourse = (course: PPLCourse) => {
    handleOpenRegister('register', {
      category: course.category,
      courseId: course.id,
    });
  };

  const handleSelectUpcomingDate = (ev: PPLUpcomingDate) => {
    if (ev.targetCourseId) {
      handleOpenRegister('register', { courseId: ev.targetCourseId });
      return;
    }
    if (ev.targetTab === 'youth') {
      handleOpenRegister('browse', { category: 'Kids on Campus' });
      return;
    }
    handleOpenRegister('browse', { category: 'Personal Enrichment' });
  };

  return (
    <div className="min-h-screen bg-[#FCFBF7] text-[#0F1D36]">
      <Navbar onOpenRegister={(mode) => handleOpenRegister(mode)} />

      <main>
        <HeroSection onOpenRegister={(mode) => handleOpenRegister(mode)} />

        <ProgramShowcase onOpenRegister={handleOpenRegister} />

        <CommunityExplorer
          onSelectCourse={handleSelectCourse}
          onOpenRegister={handleOpenRegister}
        />

        <HappeningsFooter
          onSelectUpcomingDate={handleSelectUpcomingDate}
          onOpenRegister={(mode) => handleOpenRegister(mode)}
        />
      </main>

      <RegistrationModal
        isOpen={modalOpen}
        initialMode={modalMode}
        initialCategory={modalCategory}
        preselectedCourseId={preselectedCourseId}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
