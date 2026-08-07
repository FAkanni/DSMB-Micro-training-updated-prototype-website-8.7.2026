(function () {
  const trainings = window.DSMB_TRAININGS || [];
  const roleFilters = [
    { label: 'All', value: 'all' },
    { label: 'DSMB Members', value: 'DSMB Member' },
    { label: 'Program Officers', value: 'Program Officer' },
    { label: 'Study Team Members', value: 'Study Team Member' },
    { label: 'Executive Secretaries', value: 'Executive Secretary' }
  ];
  const workflowGroupOrder = [
    'Member Approval',
    'COI',
    'Documents',
    'Orientation',
    'Setup',
    'Members',
    'Meetings',
    'ISM/SO'
  ];
  const workflowTrainingOrder = [
    'member-approval',
    'report-coi',
    'initiate-coi-executive-secretary',
    'submit-coi',
    'review-coi',
    'upload-document',
    'check-out-document',
    'check-in-document',
    'document-review',
    'initiate-document-approval-executive-secretary',
    'approve-document',
    'workflow-recovery'
  ];

  const state = {
    activeTrainingId: trainings[0] ? trainings[0].id : '',
    roleFilter: 'all',
    stepIndex: 0,
    active: false,
    complete: false,
    screen: trainings[0]?.steps[0]?.screen || 'dashboard',
    navMenuOpen: false,
    formValues: {},
    simulation: {}
  };

  const richControls = {
    'list-search': { kind: 'text', value: 'DSMB-TRN-001', exact: true },
    'entity-type': { kind: 'select', answer: 'DSMB' },
    'entity-name': { kind: 'text', value: 'Training DSMB Board 001', exact: true },
    'entity-study': { kind: 'lookup', answer: 'TRAIN-STUDY-001 - Training Study Alpha - TRAIN-GRANT-001' },
    'study-search': { kind: 'lookup', answer: 'TRAIN-STUDY-002 - Training Study Beta - TRAIN-GRANT-002' },
    'member-person': { kind: 'lookup', answer: 'Dr. Reviewer A - Neurology' },
    'member-role': { kind: 'select', answer: 'DSMB Member' },
    'adhoc-person': { kind: 'lookup', answer: 'Dr. Ad Hoc Reviewer A - External Reviewer' },
    'adhoc-role': { kind: 'select', answer: 'Ad Hoc DSMB Member' },
    'meeting-type': { kind: 'select', answer: 'Safety Review' },
    'meeting-conduct': { kind: 'select', answer: 'Virtual' },
    'written-conduct': { kind: 'select', answer: 'Written Email Review' },
    'agenda-type': { kind: 'select', answer: 'Open' },
    'agenda-study': { kind: 'select', answer: 'Safety Review' },
    'agenda-discussion': { kind: 'select', answer: 'Discussion' },
    'email-body': { kind: 'textarea', value: 'Meeting materials are ready for review. Please review the agenda and supporting documents before the meeting.', minLength: 20 },
    'document-category': { kind: 'select', answer: 'Charter' },
    'unblinded-document-category': { kind: 'select', answer: 'Unblinded Meeting Materials' },
    'document-agenda': { kind: 'select', answer: 'Closed Session Part I - TRAIN-STUDY-001' },
    'attendance-mode': { kind: 'select', answer: 'Remote' },
    'coi-member': { kind: 'lookup', answer: 'Dr. Reviewer A - DSMB Member' },
    'coi-question-1': { kind: 'radio', answer: 'Yes' },
    'coi-question-detail': { kind: 'textarea', value: 'Disclosure detail entered for reviewer evaluation.', minLength: 12 },
    'coi-review-outcome': { kind: 'select', answer: 'Approved' },
    'coi-review-comments': { kind: 'textarea', value: 'No disqualifying conflict identified after review.', minLength: 12 },
    'member-outcome': { kind: 'select', answer: 'Eligible to serve as a consultant to provide expert opinion, but is not eligible to serve as a DSMB/ISM/SO member (Can review material but cannot vote)' },
    'member-comments': { kind: 'textarea', value: 'Recommend consultant-only eligibility due to disclosed relationship.', minLength: 12 },
    'document-approval-outcome': { kind: 'radio', answer: 'Approved' },
    'document-approval-comments': { kind: 'textarea', value: 'Document is complete and ready for approval.', minLength: 12 }
  };

  const elements = {};

  function init() {
    elements.roleFilter = document.getElementById('roleFilter');
    elements.moduleList = document.getElementById('moduleList');
    elements.stage = document.getElementById('stage');
    elements.trainingTitle = document.getElementById('trainingTitle');
    elements.trainingMeta = document.getElementById('trainingMeta');
    elements.progressFill = document.getElementById('progressFill');
    elements.progressText = document.getElementById('progressText');
    elements.startButton = document.getElementById('startButton');
    elements.backButton = document.getElementById('backButton');
    elements.skipButton = document.getElementById('skipButton');
    elements.resetButton = document.getElementById('resetButton');
    elements.coachmark = document.getElementById('coachmark');
    elements.backdrop = document.getElementById('backdrop');

    elements.startButton.addEventListener('click', () => startTraining(state.activeTrainingId));
    elements.backButton.addEventListener('click', previousStep);
    elements.skipButton.addEventListener('click', skipStep);
    elements.resetButton.addEventListener('click', stopTraining);

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('pointerdown', onDocumentPointerDown, true);
    document.addEventListener('input', onDocumentInput);
    window.addEventListener('resize', measureCoachmarkSoon);
    window.addEventListener('scroll', measureCoachmarkSoon, true);
    window.completeCoiConfirmationTraining = completeCoiConfirmationTraining;

    selectTraining(state.activeTrainingId);
  }

  function activeTraining() {
    return trainings.find(training => training.id === state.activeTrainingId) || trainings[0];
  }

  function isFindSpecificMeetingTraining() {
    return state.activeTrainingId && state.activeTrainingId.startsWith('find-specific-meeting-');
  }

  function isTrainingVariant(baseId) {
    return state.activeTrainingId === baseId || state.activeTrainingId.startsWith(`${baseId}-`);
  }

  function currentStep() {
    const training = activeTraining();
    return training.steps[state.stepIndex];
  }

  function selectTraining(trainingId) {
    state.activeTrainingId = trainingId;
    state.stepIndex = 0;
    state.active = false;
    state.complete = false;
    resetSimulation();
    state.screen = currentStep().screen;
    render();
  }

  function startTraining(trainingId) {
    state.activeTrainingId = trainingId;
    state.stepIndex = 0;
    state.active = true;
    state.complete = false;
    resetSimulation();
    state.screen = currentStep().screen;
    render();
    measureCoachmark();
    measureCoachmarkSoon();
  }

  function stopTraining() {
    state.active = false;
    state.complete = false;
    render();
  }

  function previousStep() {
    if (!state.active || state.stepIndex === 0) {
      return;
    }

    state.stepIndex -= 1;
    restoreSimulationToCurrentStep();
    render();
    measureCoachmarkSoon();
  }

  function skipStep() {
    if (!state.active) {
      return;
    }

    applyAction(currentStep().targetId);
    advanceStep();
  }

  function onDocumentClick(event) {
    const tourBackButton = event.target.closest('[data-tour-back]');

    if (tourBackButton) {
      previousStep();
      return;
    }

    const tourSkipButton = event.target.closest('[data-tour-skip]');

    if (tourSkipButton) {
      skipStep();
      return;
    }

    const trainingButton = event.target.closest('[data-training-id]');

    if (trainingButton) {
      selectTraining(trainingButton.getAttribute('data-training-id'));
      return;
    }

    const startCardButton = event.target.closest('[data-start-training-id]');

    if (startCardButton) {
      startTraining(startCardButton.getAttribute('data-start-training-id'));
      return;
    }

    const roleFilterButton = event.target.closest('[data-role-filter]');

    if (roleFilterButton) {
      setRoleFilter(roleFilterButton.getAttribute('data-role-filter'));
      return;
    }

    const hamburgerButton = event.target.closest('[data-nav-menu-toggle]');

    if (hamburgerButton) {
      state.navMenuOpen = !state.navMenuOpen;
      render();
      measureCoachmarkSoon();
      return;
    }

    if (!event.target.closest('.nav-menu-shell')) {
      state.navMenuOpen = false;
    }

    if (!state.active) {
      return;
    }

    const step = currentStep();
    const target = event.target.closest(`[data-target="${step.targetId}"]`);

    if (!target) {
      return;
    }

    const control = richControls[step.targetId];

    if (control && ['text', 'textarea'].includes(control.kind)) {
      const field = target.matches('[data-text-target]')
        ? target
        : target.querySelector('[data-text-target]');

      if (field) {
        field.focus();
      }

      return;
    }

    if (control && ['select', 'lookup', 'radio'].includes(control.kind) && !target.hasAttribute('data-control-option')) {
      return;
    }

    if (step.targetId === 'coi-confirm-yes') {
      completeTrainingStep(step.targetId);
      return;
    }

    applyAction(step.targetId);
    advanceStep();
  }

  function onDocumentPointerDown(event) {
    if (!state.active || currentStep()?.targetId !== 'coi-confirm-yes') {
      return;
    }

    const clickedYes = event.target.closest('[data-target="coi-confirm-yes"]');
    const clickedDialog = event.target.closest('.confirmation-dialog');
    const clickedCancel = event.target.closest('.confirmation-cancel, .modal-close');

    if ((!clickedYes && !clickedDialog) || clickedCancel) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    completeTrainingStep('coi-confirm-yes');
  }

  function onDocumentInput(event) {
    if (!state.active) {
      return;
    }

    const field = event.target.closest('[data-text-target]');

    if (!field) {
      return;
    }

    const targetId = field.getAttribute('data-text-target');
    const step = currentStep();

    if (targetId !== step.targetId) {
      return;
    }

    const control = richControls[targetId];

    if (!control || !['text', 'textarea'].includes(control.kind)) {
      return;
    }

    state.formValues[targetId] = field.value;

    if (!textEntryComplete(control, field.value)) {
      return;
    }

    applyAction(targetId);
    advanceStep();
  }

  function advanceStep() {
    const training = activeTraining();

    if (state.stepIndex >= training.steps.length - 1) {
      completeTraining();
      return;
    }

    state.stepIndex += 1;
    state.screen = currentStep().screen;
    render();
    measureCoachmarkSoon();
  }

  function completeTrainingStep(targetId) {
    applyAction(targetId);
    completeTraining();
  }

  function completeTraining() {
    state.active = false;
    state.complete = true;
    removeTargetSpotlight();
    render();
  }

  function completeCoiConfirmationTraining(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    if (!state.active || currentStep()?.targetId !== 'coi-confirm-yes') {
      return;
    }

    completeTrainingStep('coi-confirm-yes');
  }

  function restoreSimulationToCurrentStep() {
    const training = activeTraining();
    const completedSteps = training.steps.slice(0, state.stepIndex);

    resetSimulation();

    completedSteps.forEach(step => applyAction(step.targetId));
    state.screen = currentStep().screen;
  }

  function resetSimulation() {
    const id = state.activeTrainingId;

    const isCheckOutTraining = id === 'check-out-document' || id.startsWith('check-out-document-');
    const isCheckInTraining = id === 'check-in-document' || id.startsWith('check-in-document-');
    const startsWithAny = prefixes => prefixes.some(prefix => id.startsWith(prefix));

    state.formValues = {};
    state.simulation = {
      listFiltered: false,
      entitySaved: id !== 'create-entity',
      entityTypeSelected: false,
      entityNameEntered: false,
      entityStudySelected: false,
      detailsReviewed: false,
      studiesExpanded: false,
      studySelected: false,
      studyAdded: id !== 'add-study',
      membersExpanded: false,
      memberSelected: false,
      memberRoleSelected: false,
      memberAdded: id !== 'add-member',
      adhocSelected: false,
      adhocStudySelected: false,
      adhocAdded: id !== 'add-adhoc-member',
      meetingsExpanded: false,
      participantsExpanded: false,
      meetingTypeSelected: false,
      meetingConductSelected: false,
      meetingCreated: !['create-meeting', 'create-meeting-executive-secretary', 'ismso-written-review', 'written-review-meeting-executive-secretary'].includes(id),
      meetingStatus: id === 'run-meeting' || id.startsWith('run-meeting-') ? 'Published' : 'Draft',
      agendaExpanded: false,
      agendaTypeSelected: false,
      agendaStudySelected: false,
      agendaDateTimeEntered: false,
      agendaDiscussionSelected: false,
      agendaAdded: ['publish-meeting', 'run-meeting', 'document-review', 'approve-document'].includes(id) || id.startsWith('run-meeting-'),
      emailRecipientsReviewed: false,
      emailBodyReviewed: false,
      emailDraftSaved: false,
      emailPreviewed: false,
      conductExpanded: false,
      attendanceOpened: false,
      attendanceModeSelected: false,
      attendanceSaved: false,
      documentsOpened: false,
      documentCategorySelected: false,
      unblindedCategorySelected: false,
      documentAgendaSelected: false,
      documentUploaded: false,
      documentSaved: ['document-review', 'workflow-recovery', 'approve-document'].includes(id) || isCheckOutTraining || isCheckInTraining || startsWithAny(['approve-document-']),
      documentCheckedOut: isCheckInTraining,
      documentCheckedIn: false,
      documentApprovalOpened: false,
      documentApprovalSummaryReviewed: false,
      documentApprovalOutcomeSelected: false,
      documentApprovalComments: false,
      documentApprovalSubmitted: false,
      agendaAccessReviewed: false,
      closedAgendaSelected: false,
      agendaDocumentsOpened: false,
      documentReviewInitiated: id === 'approve-document' || id.startsWith('approve-document-'),
      nextReviewersReviewed: false,
      validationFailed: false,
      prerequisiteFixed: false,
      coiPanelOpened: false,
      coiMemberSelected: false,
      coiContextReviewed: false,
      coiCreated: id === 'submit-coi',
      coiHeaderReviewed: false,
      coiQuestionAnswered: false,
      coiDetailEntered: false,
      coiSaved: false,
      coiSubmitted: id === 'review-coi',
      coiDashboardFiltered: false,
      coiReviewOpened: false,
      coiResponsesReviewed: false,
      coiOutcomeSelected: false,
      coiReviewComments: false,
      coiReviewSubmitted: false,
      memberDashboardFiltered: false,
      memberPackageOpened: false,
      memberOutcomeSelected: false,
      memberComments: false,
      memberConfirmed: false,
      memberSubmitted: false,
      isIsmso: id === 'ismso-written-review' || id === 'written-review-meeting-executive-secretary',
      writtenConductSelected: false
    };
  }

  function applyAction(targetId) {
    const sim = state.simulation;
    const control = richControls[targetId];

    state.navMenuOpen = false;

    if (control && ['text', 'textarea'].includes(control.kind) && !state.formValues[targetId]) {
      state.formValues[targetId] = control.value;
    }

    switch (targetId) {
      case 'nav-safety':
      case 'executive-secretary-dsmb-tile':
        if (state.activeTrainingId === 'ismso-written-review') {
          sim.isIsmso = true;
          state.screen = 'ismso-list';
        } else {
          state.screen = 'dsmb-list';
        }
        break;
      case 'list-search':
        sim.listFiltered = true;
        break;
      case 'view-ismso':
        sim.isIsmso = true;
        state.screen = 'ismso-list';
        break;
      case 'ismso-row':
        sim.isIsmso = true;
        state.screen = 'ismso-details';
        break;
      case 'entity-row':
        if (isTrainingVariant('build-agenda') || isTrainingVariant('publish-meeting')) {
          sim.meetingsExpanded = true;
        }
        state.screen = 'details';
        break;
      case 'details-panels':
        sim.detailsReviewed = true;
        state.screen = 'dsmb-list';
        break;
      case 'add-entity':
        state.screen = 'entity-modal';
        break;
      case 'entity-type':
        sim.entityTypeSelected = true;
        break;
      case 'entity-name':
        sim.entityNameEntered = true;
        break;
      case 'entity-study':
        sim.entityStudySelected = true;
        break;
      case 'entity-save':
        sim.entitySaved = true;
        state.screen = 'dsmb-list';
        break;
      case 'studies-panel':
        sim.studiesExpanded = true;
        break;
      case 'add-study':
        state.screen = 'study-modal';
        break;
      case 'study-search':
        sim.studySelected = true;
        break;
      case 'study-save':
        sim.studyAdded = true;
        state.screen = 'details';
        break;
      case 'studies-row-new':
        break;
      case 'members-panel':
        sim.membersExpanded = true;
        break;
      case 'add-member':
        state.screen = isTrainingVariant('add-adhoc-member') || isTrainingVariant('report-coi') || isTrainingVariant('initiate-coi-executive-secretary')
          ? 'adhoc-modal'
          : 'member-modal';
        break;
      case 'member-person':
        sim.memberSelected = true;
        break;
      case 'member-role':
        sim.memberRoleSelected = true;
        break;
      case 'member-save':
        sim.memberAdded = true;
        state.screen = 'details';
        break;
      case 'member-row-new':
        break;
      case 'adhoc-person':
        sim.adhocSelected = true;
        break;
      case 'adhoc-role':
        sim.adhocRoleSelected = true;
        break;
      case 'adhoc-save':
        sim.adhocAdded = true;
        state.screen = 'details';
        break;
      case 'adhoc-row-new':
        break;
      case 'meetings-panel':
        sim.meetingsExpanded = true;
        break;
      case 'add-meeting':
        state.screen = 'meeting-modal';
        break;
      case 'meeting-type':
        sim.meetingTypeSelected = true;
        break;
      case 'meeting-conduct':
        sim.meetingConductSelected = true;
        break;
      case 'written-conduct':
        sim.writtenConductSelected = true;
        sim.meetingConductSelected = true;
        break;
      case 'meeting-save':
        sim.meetingCreated = true;
        sim.meetingStatus = 'Draft';
        sim.meetingsExpanded = true;
        state.screen = isTrainingVariant('create-meeting') || state.activeTrainingId === 'written-review-meeting-executive-secretary' ? 'details' : 'meeting-details';
        break;
      case 'new-meeting-row':
      case 'new-meeting-link':
        state.screen = 'meeting-details';
        break;
      case 'agenda-panel':
        sim.agendaExpanded = true;
        break;
      case 'add-agenda':
        state.screen = 'agenda-modal';
        break;
      case 'agenda-date-time':
        sim.agendaDateTimeEntered = true;
        break;
      case 'agenda-type':
        sim.agendaTypeSelected = true;
        break;
      case 'agenda-study':
        sim.agendaStudySelected = true;
        break;
      case 'agenda-discussion':
        sim.agendaDiscussionSelected = true;
        break;
      case 'agenda-save':
        sim.agendaAdded = true;
        sim.prerequisiteFixed = true;
        state.screen = isTrainingVariant('workflow-recovery') ? 'workflow-dialog' : 'meeting-details';
        break;
      case 'agenda-row-new':
        break;
      case 'closed-agenda-row':
        sim.closedAgendaSelected = true;
        state.screen = 'agenda-documents';
        break;
      case 'draft-email':
        state.screen = 'email-modal';
        break;
      case 'email-recipients':
        sim.emailRecipientsReviewed = true;
        break;
      case 'email-body':
        sim.emailBodyReviewed = true;
        break;
      case 'save-draft':
        sim.emailDraftSaved = true;
        break;
      case 'preview-email':
        sim.emailPreviewed = true;
        break;
      case 'publish-email':
        sim.emailDraftSaved = true;
        sim.meetingStatus = 'Published';
        state.screen = 'meeting-details';
        break;
      case 'start-meeting':
        sim.meetingStatus = 'In Progress';
        break;
      case 'meeting-information-panels':
        break;
      case 'conduct-panel':
        sim.conductExpanded = true;
        break;
      case 'participants-panel':
        sim.participantsExpanded = true;
        break;
      case 'agenda-access-toggle':
        sim.participantsExpanded = true;
        sim.agendaAccessReviewed = true;
        break;
      case 'attendance-capture':
        sim.attendanceOpened = true;
        break;
      case 'attendance-mode':
        sim.attendanceModeSelected = true;
        break;
      case 'attendance-save':
        sim.attendanceSaved = true;
        break;
      case 'end-meeting':
        sim.meetingStatus = 'Completed';
        break;
      case 'meeting-status':
        break;
      case 'meeting-title':
      case 'specific-meeting-link':
        state.screen = 'meeting-details';
        break;
      case 'published-meeting-row':
        state.screen = 'meeting-details';
        break;
      case 'published-meeting-status':
        break;
      case 'documents-panel':
        sim.documentsOpened = true;
        state.screen = 'documents';
        break;
      case 'add-document':
        state.screen = 'document-modal';
        break;
      case 'document-category':
        sim.documentCategorySelected = true;
        break;
      case 'unblinded-document-category':
        sim.unblindedCategorySelected = true;
        break;
      case 'document-agenda':
        sim.documentAgendaSelected = true;
        break;
      case 'document-upload':
        sim.documentUploaded = true;
        break;
      case 'document-save':
        sim.documentSaved = true;
        state.screen = isTrainingVariant('upload-unblinded-closed-agenda') ? 'agenda-documents' : 'documents';
        break;
      case 'document-row-new':
      case 'published-document-row':
        break;
      case 'document-menu':
        break;
      case 'document-checkout':
        sim.documentCheckedOut = true;
        break;
      case 'document-checkin':
        sim.documentCheckedIn = true;
        break;
      case 'document-review-action':
        if (isTrainingVariant('approve-document')) {
          sim.documentApprovalOpened = true;
          state.screen = 'document-approval';
        } else if (state.activeTrainingId === 'initiate-document-approval-executive-secretary') {
          sim.documentReviewInitiated = true;
          state.screen = 'documents';
        } else if (isTrainingVariant('workflow-recovery') && !sim.prerequisiteFixed) {
          sim.validationFailed = true;
          state.screen = 'validation-error';
        } else {
          state.screen = 'workflow-dialog';
        }
        break;
      case 'workflow-summary':
        break;
      case 'workflow-confirm':
        sim.validationFailed = false;
        sim.documentReviewInitiated = true;
        state.screen = 'documents';
        break;
      case 'document-review-status':
        break;
      case 'document-next-reviewers':
        sim.nextReviewersReviewed = true;
        break;
      case 'document-approval-action':
        sim.documentApprovalOpened = true;
        state.screen = 'document-approval';
        break;
      case 'document-approval-summary':
        sim.documentApprovalSummaryReviewed = true;
        break;
      case 'document-approval-outcome':
        sim.documentApprovalOutcomeSelected = true;
        break;
      case 'document-approval-comments':
        sim.documentApprovalComments = true;
        break;
      case 'document-approval-submit':
        sim.documentApprovalSubmitted = true;
        state.screen = 'documents';
        break;
      case 'validation-message':
        sim.validationFailed = true;
        break;
      case 'fix-prereq':
        state.screen = 'meeting-details';
        break;
      case 'coi-panel':
        sim.coiPanelOpened = true;
        state.screen = 'coi-panel';
        break;
      case 'report-coi':
        sim.coiActionMenuOpened = true;
        break;
      case 'coi-initiate-member-approval':
        state.screen = 'coi-confirmation';
        break;
      case 'coi-row':
        state.screen = 'coi-form';
        break;
      case 'coi-confirm-yes':
      case 'coi-create':
        sim.coiCreated = true;
        state.screen = targetId === 'coi-confirm-yes' ? 'coi-panel' : 'coi-form';
        break;
      case 'coi-form-header':
        sim.coiHeaderReviewed = true;
        break;
      case 'coi-question-1':
        sim.coiQuestionAnswered = true;
        break;
      case 'coi-question-detail':
        sim.coiDetailEntered = true;
        break;
      case 'coi-save':
        sim.coiSaved = true;
        break;
      case 'coi-submit':
        state.screen = 'esignature';
        break;
      case 'esign-confirm':
        sim.coiSubmitted = true;
        state.screen = 'coi-form';
        break;
      case 'coi-status':
        break;
      case 'coi-dashboard-link':
        state.screen = 'coi-dashboard';
        break;
      case 'coi-filter-my-task':
        sim.coiDashboardFiltered = true;
        break;
      case 'coi-dashboard-row':
        sim.coiReviewOpened = true;
        state.screen = 'coi-review';
        break;
      case 'coi-review-responses':
        sim.coiResponsesReviewed = true;
        break;
      case 'coi-review-outcome':
        sim.coiOutcomeSelected = true;
        break;
      case 'coi-review-comments':
        sim.coiReviewComments = true;
        break;
      case 'coi-review-submit':
        sim.coiReviewSubmitted = true;
        break;
      case 'member-dashboard-link':
        state.screen = 'member-dashboard';
        break;
      case 'member-filter-my-task':
        sim.memberDashboardFiltered = true;
        break;
      case 'member-package-row':
        sim.memberPackageOpened = true;
        state.screen = 'member-package';
        break;
      case 'member-outcome':
        sim.memberOutcomeSelected = true;
        break;
      case 'member-comments':
        sim.memberComments = true;
        break;
      case 'member-confirm':
        sim.memberConfirmed = true;
        break;
      case 'member-submit':
        sim.memberSubmitted = true;
        break;
    }
  }

  function render() {
    const training = activeTraining();
    const step = currentStep();
    const stepCount = training.steps.length;
    const progress = state.complete ? 100 : state.active ? Math.round(((state.stepIndex + 1) / stepCount) * 100) : 0;

    elements.trainingTitle.textContent = training.title;
    elements.trainingMeta.innerHTML = `
      <span><strong>Role</strong> ${escapeHtml(training.role)}</span>
      <span><strong>Route</strong> ${escapeHtml(training.route)}</span>
      <span><strong>Screen</strong> ${escapeHtml(screenLabel(state.screen))}</span>
    `;
    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = state.complete
      ? 'Complete'
      : state.active
        ? `Step ${state.stepIndex + 1} of ${stepCount}`
        : 'Ready';
    elements.startButton.textContent = state.active ? 'Restart Walkthrough' : 'Start Walkthrough';
    elements.backButton.disabled = !state.active || state.stepIndex === 0;
    elements.skipButton.disabled = !state.active;
    elements.resetButton.disabled = !state.active && !state.complete;

    renderModuleList();
    elements.stage.innerHTML = renderStage();
    renderCoachmark(step);
    bindFinalCompletionControl();
  }

  function bindFinalCompletionControl() {
    if (!state.active || currentStep()?.targetId !== 'coi-confirm-yes') {
      return;
    }

    const finalButton = elements.stage.querySelector('[data-target="coi-confirm-yes"]');

    if (!finalButton) {
      return;
    }

    finalButton.addEventListener('pointerup', completeCoiConfirmationTraining, { once: true });
    finalButton.addEventListener('click', completeCoiConfirmationTraining, { once: true });
    finalButton.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        completeCoiConfirmationTraining(event);
      }
    }, { once: true });
  }

  function renderModuleList() {
    const filteredTrainings = filteredTrainingList();
    const grouped = filteredTrainings.reduce((acc, training) => {
      acc[training.group] = acc[training.group] || [];
      acc[training.group].push(training);
      return acc;
    }, {});
    Object.values(grouped).forEach(groupTrainings => {
      groupTrainings.sort((a, b) => trainingWorkflowIndex(a.id) - trainingWorkflowIndex(b.id));
    });

    renderRoleFilter();

    if (filteredTrainings.length === 0) {
      elements.moduleList.innerHTML = `
        <div class="empty-module-list">
          <strong>No micro-trainings found</strong>
          <span>Try another role filter.</span>
        </div>
      `;
      return;
    }

    const orderedGroups = Object.keys(grouped).sort((a, b) => {
      const aIndex = workflowGroupOrder.indexOf(a);
      const bIndex = workflowGroupOrder.indexOf(b);
      const normalizedA = aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex;
      const normalizedB = bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex;

      return normalizedA === normalizedB ? a.localeCompare(b) : normalizedA - normalizedB;
    });

    elements.moduleList.innerHTML = orderedGroups.map(group => `
      <section class="module-group">
        <h3>${escapeHtml(group)}</h3>
        ${grouped[group].map(training => `
          <article class="module-card ${training.id === state.activeTrainingId ? 'selected' : ''}">
            <button type="button" class="module-select" data-training-id="${escapeHtml(training.id)}">
              <span class="module-icon" aria-hidden="true">${moduleInitials(training.title)}</span>
              <span>
                <strong>${escapeHtml(training.title)}</strong>
                <small>${escapeHtml(training.role)} · ${escapeHtml(training.duration)}</small>
              </span>
            </button>
            <p>${escapeHtml(training.summary)}</p>
            <button type="button" class="mini-action" data-start-training-id="${escapeHtml(training.id)}">Start</button>
          </article>
        `).join('')}
      </section>
    `).join('');
  }

  function renderRoleFilter() {
    if (!elements.roleFilter) {
      return;
    }

    elements.roleFilter.innerHTML = roleFilters.map(filter => `
      <button
        type="button"
        class="role-filter-button ${state.roleFilter === filter.value ? 'selected' : ''}"
        data-role-filter="${escapeHtml(filter.value)}"
        aria-pressed="${state.roleFilter === filter.value ? 'true' : 'false'}"
      >${escapeHtml(filter.label)}</button>
    `).join('');
  }

  function trainingWorkflowIndex(trainingId) {
    const index = workflowTrainingOrder.indexOf(trainingId);

    return index === -1 ? workflowTrainingOrder.length : index;
  }

  function filteredTrainingList() {
    if (state.roleFilter === 'all') {
      return trainings;
    }

    return trainings.filter(training => training.role === state.roleFilter);
  }

  function setRoleFilter(roleFilter) {
    state.roleFilter = roleFilters.some(filter => filter.value === roleFilter) ? roleFilter : 'all';

    const filteredTrainings = filteredTrainingList();
    const activeTrainingIsVisible = filteredTrainings.some(training => training.id === state.activeTrainingId);

    if (!activeTrainingIsVisible && filteredTrainings.length > 0) {
      state.activeTrainingId = filteredTrainings[0].id;
      state.stepIndex = 0;
      state.active = false;
      state.complete = false;
      resetSimulation();
      state.screen = currentStep().screen;
    }

    render();
  }

  function renderStage() {
    return `
      <div class="croms-frame">
        ${renderAppBar()}
        ${renderBreadcrumbs()}
        <main class="inner-container-sim">
          ${state.complete ? renderCompletion() : renderScreen()}
        </main>
      </div>
    `;
  }

  function renderAppBar() {
    return `
      <header id="app-header-sim">
        <div class="primary-header blue-100 shadow-1 scroll-1">
          <div class="inner">
            <div>
              <h1 class="text-white zero-pad">National Institute on Aging</h1>
              <h2 class="text-blue-25 zero-pad">Clinical Research Operations &amp; Management System (CROMS)</h2>
            </div>
            <div class="user-info">
              <button type="button" class="avatar btn custom-focus" aria-label="User Settings">
                <span class="fa-user-circle" aria-hidden="true">●</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function renderBreadcrumbs() {
    const parts = breadcrumbParts();

    return `
      <div id="breadcrumbs-sim">
        <div class="inner">
          <div class="crumbs">
            <span class="home-icon" aria-hidden="true">⌂</span>
            ${parts.length === 0
              ? '<strong>Home</strong>'
              : `<a>Home</a>${parts.map((part, index) => `
                  <span class="chevron">›</span>${index === parts.length - 1 ? `<strong>${escapeHtml(part)}</strong>` : `<a>${escapeHtml(part)}</a>`}
                `).join('')}`}
          </div>
          <div>
            ${renderNavMenu()}
          </div>
        </div>
      </div>
    `;
  }

  function renderNavMenu() {
    const showIsmsoSwitch = state.screen === 'dsmb-list';
    const menuOpen = state.navMenuOpen || isCurrentTarget('view-ismso');

    return `
      <div class="nav-menu-shell">
        <button
          type="button"
          class="hamburger btn icon-btn custom-focus"
          aria-label="Full Navigation Menu"
          aria-expanded="${menuOpen ? 'true' : 'false'}"
          data-nav-menu-toggle
        >
          <span aria-hidden="true">&#9776;</span>
        </button>
        ${menuOpen ? `
          <div class="nav-dropdown" aria-label="Full Navigation Menu">
            <button type="button" class="nav-dropdown-item" data-target="nav-safety">
              <span>DSMB/ISM/SO</span>
            </button>
            ${showIsmsoSwitch ? `
              <button type="button" class="nav-dropdown-item" data-target="view-ismso">
                <span class="ism-switch-icon" aria-hidden="true"></span>
                <span>View ISM/SO(s)</span>
              </button>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  function breadcrumbParts() {
    switch (state.screen) {
      case 'home':
      case 'dashboard':
        return [];
      case 'dsmb-list':
      case 'ismso-list':
      case 'entity-modal':
      case 'member-dashboard':
      case 'coi-dashboard':
        return ['Safety Monitoring Oversight', screenLabel(state.screen)];
      case 'details':
      case 'ismso-details':
      case 'study-modal':
      case 'member-modal':
      case 'adhoc-modal':
      case 'documents':
      case 'document-modal':
      case 'workflow-dialog':
      case 'validation-error':
      case 'document-approval':
      case 'coi-panel':
      case 'coi-modal':
        return ['Safety Monitoring Oversight', 'DSMB Details'];
      case 'meeting-modal':
      case 'meeting-details':
      case 'agenda-modal':
      case 'email-modal':
        return ['Safety Monitoring Oversight', 'DSMB Details', 'Meeting Details'];
      case 'coi-form':
      case 'esignature':
      case 'coi-review':
        return ['Safety Monitoring Oversight', 'DSMB Details', 'COI Form'];
      case 'member-package':
        return ['Safety Monitoring Oversight', 'Member Approval Package'];
      default:
        return [screenLabel(state.screen)];
    }
  }

  function renderScreen() {
    switch (state.screen) {
      case 'home':
      case 'dashboard':
        return renderDashboard();
      case 'dsmb-list':
        return renderDsmbList();
      case 'ismso-list':
        return renderIsmsoList();
      case 'details':
        return renderDetails(false);
      case 'ismso-details':
        return renderDetails(true);
      case 'entity-modal':
        return renderEntityModal();
      case 'study-modal':
        return renderStudyModal();
      case 'member-modal':
        return renderMemberModal(false);
      case 'adhoc-modal':
        return renderMemberModal(true);
      case 'meeting-modal':
        return renderMeetingModal();
      case 'meeting-details':
        return renderMeetingDetails();
      case 'agenda-modal':
        return renderAgendaModal();
      case 'agenda-documents':
        return renderAgendaDocuments();
      case 'email-modal':
        return renderEmailModal();
      case 'documents':
        return renderDocuments();
      case 'document-modal':
        return renderDocumentModal();
      case 'workflow-dialog':
        return renderWorkflowDialog();
      case 'validation-error':
        return renderValidationError();
      case 'document-approval':
        return renderDocumentApproval();
      case 'coi-panel':
        return renderCoiPanel();
      case 'coi-modal':
        return renderCoiModal();
      case 'coi-confirmation':
        return renderCoiConfirmation();
      case 'coi-form':
        return renderCoiForm();
      case 'esignature':
        return renderEsignature();
      case 'coi-dashboard':
        return renderCoiDashboard();
      case 'coi-review':
        return renderCoiReview();
      case 'member-dashboard':
        return renderMemberDashboard();
      case 'member-package':
        return renderMemberPackage();
      case 'completion':
        return renderCompletion();
      default:
        return renderDashboard();
    }
  }

  function renderDashboard() {
    if (activeTraining()?.role === 'Program Officer') {
      return renderProgramOfficerDashboard();
    }

    if (isDsmbMemberFindTraining()) {
      return renderDsmbMemberDashboard();
    }

    if (activeTraining()?.role === 'Study Team Member') {
      return renderStudyTeamMemberDashboard();
    }

    if (isExecutiveSecretaryTraining()) {
      return renderExecutiveSecretaryDashboard();
    }

    return `
      <section class="dashboard-card shadow-1 bg-white">
        <div class="row tile-row">
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_Grant Mgr.png', 'Grant Manager')}
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_Study Mgr.png', 'Study Manager')}
          <button type="button" class="tile-button" data-target="nav-safety" title="DSMB/ISM/SO">
            <img src="assets/images/tiles/Dashboard_Tiles_DSMB-ISM-SO.png" width="201" height="200" alt="DSMB/ISM/SO">
          </button>
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_DocManager.png', 'Document Manager')}
        </div>
      </section>
    `;
  }

  function isExecutiveSecretaryTraining() {
    return activeTraining()?.role === 'Executive Secretary';
  }

  function renderExecutiveSecretaryDashboard() {
    return `
      <section class="dashboard-card role-dashboard executive-secretary-home shadow-1 bg-white">
        <div class="row tile-row executive-secretary-tile-row">
          ${dashboardTextTile('My Dashboard', 'dashboard')}
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_Grant Mgr.png', 'Grant Manager')}
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_Study Mgr.png', 'Study Manager')}
          ${dashboardTextTile('Analytics & Visualization', 'analytics')}
          ${dashboardTextTile('Master Contact', 'master-contact')}
          ${dashboardTextTile('API & Data Exchange', 'api-exchange')}
          <button type="button" class="tile-button" data-target="executive-secretary-dsmb-tile" title="DSMB/ISM/SO">
            <img src="assets/images/tiles/Dashboard_Tiles_DSMB-ISM-SO.png" width="201" height="200" alt="DSMB/ISM/SO">
          </button>
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_DocManager.png', 'Document Manager')}
        </div>
      </section>
    `;
  }

  function renderProgramOfficerDashboard() {
    return `
      <section class="dashboard-card role-dashboard program-officer-home shadow-1 bg-white">
        <div class="row tile-row po-tile-row">
          ${dashboardTextTile('My Dashboard', 'dashboard')}
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_Grant Mgr.png', 'Grant Manager')}
          ${dashboardTile('assets/images/tiles/Dashboard_Tile_Study Mgr.png', 'Study Manager')}
          ${dashboardTextTile('Analytics & Visualization', 'analytics')}
          <button type="button" class="tile-button" data-target="nav-safety" title="DSMB/ISM/SO">
            <img src="assets/images/tiles/Dashboard_Tiles_DSMB-ISM-SO.png" width="201" height="200" alt="DSMB/ISM/SO">
          </button>
        </div>
      </section>
    `;
  }

  function renderDsmbMemberDashboard() {
    return `
      <section class="dashboard-card role-dashboard dsmb-member-home sandbox-home shadow-1 bg-white">
        <div class="member-single-tile">
          <button type="button" class="tile-button" data-target="nav-safety" title="DSMB/ISM/SO">
            <img src="assets/images/tiles/Dashboard_Tiles_DSMB-ISM-SO.png" width="201" height="200" alt="DSMB/ISM/SO">
          </button>
        </div>
      </section>
    `;
  }

  function renderStudyTeamMemberDashboard() {
    return `
      <section class="dashboard-card role-dashboard study-team-home shadow-1 bg-white">
        <div class="row tile-row study-team-tile-row">
          ${dashboardTextTile('My Grants', 'grants')}
          ${dashboardTextTile('My Studies', 'studies')}
          <button type="button" class="tile-button" data-target="nav-safety" title="DSMB/ISM/SO">
            <img src="assets/images/tiles/Dashboard_Tiles_DSMB-ISM-SO.png" width="201" height="200" alt="DSMB/ISM/SO">
          </button>
        </div>
      </section>
    `;
  }

  function renderDsmbList() {
    const sim = state.simulation;
    const approvalWorkflowTraining = state.activeTrainingId === 'initiate-document-approval-executive-secretary';
    const isProgramOfficer = isProgramOfficerFindTraining();
    const isDsmbMember = isDsmbMemberFindTraining();
    const isStudyTeamMember = isStudyTeamMemberFindTraining();
    if (approvalWorkflowTraining) {
      return `
        <section class="screen-with-header">
          <div class="dsmb-list-heading">
            <h3>DSMB List <span class="dsmb-count-badge">79 DSMBs</span></h3>
            <button type="button" class="view-ism-action"><span>☷</span> View ISM/SO(s)</button>
          </div>
          <div class="dsmb-list-toolbar">
            <div class="main-controls">
              ${searchInput('list-search', sim.listFiltered, state.formValues['list-search'] || '', 'Search')}
              <button type="button" class="btn-secondary filter-button"><span>▼</span> Filter</button>
              <button type="button" class="columns-button"><span>▦</span> Columns <span>⌄</span></button>
            </div>
            <div class="screen-actions">
              <button type="button" class="btn btn-primary" data-target="member-dashboard-link">Member Approval Package Dashboard</button>
              <button type="button" class="btn btn-primary" data-target="coi-dashboard-link">COI Dashboard</button>
              <button type="button" class="dsmb-add-entity-action" data-target="add-entity"><span>+</span> Add Safety Monitoring Oversight Entity</button>
            </div>
          </div>
          <div class="below-sub-header">
            <div class="list-table-container shadow-1 bg-white rounded">
              <div class="table-wrap">
                <table class="table list-table">
                  <thead>
                    <tr>
                      <th>DSMB Name</th>
                      <th>Study PI</th>
                      <th>DSMB Chair</th>
                      <th>Study Number</th>
                      <th>Grant Number</th>
                      <th>PO Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><button type="button" class="link-button" data-target="entity-row">Zimmerman (Nightlight; R01 AG075010)</button></td>
                      <td>Williams, Kristine N (DBSR-10109)<br>Zimmerman, Sheryl (DGCG-10737)<br>Kallestrup, Peter; Harvey, Phillip; Czaja, Sara (DN-10231)</td>
                      <td>Doe, John L</td>
                      <td>DBSR-10109<br>DGCG-10737<br>DN-10231</td>
                      <td>5 R61 AG061881-02<br>5 R01 AG075010-03<br>5 R44 AG057238-04</td>
                      <td>Bhattacharyya, Partha (DBSR-10109)<br>Nellissery, Maggie J (DGCG-10737)<br>McLinden, Kristina (DN-10231)</td>
                    </tr>
                    <tr>
                      <td><button type="button" class="link-button">Walkthrough of Initial COI Workflow</button></td>
                      <td>Attarha, Mouna; Van Vleet, Thomas</td>
                      <td>Potter, Harry</td>
                      <td>DN-10161</td>
                      <td>5 R44 AG039965-06</td>
                      <td>Sutterer, Matthew</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      `;
    }
    const meta = isProgramOfficer
      ? [
          ['Role View', 'Program Officer'],
          ['Assigned DSMBs', '3'],
          ['Filtered', sim.listFiltered ? 'Yes' : 'No']
        ]
      : isDsmbMember
        ? [
            ['Role View', 'DSMB Member'],
            ['Assigned DSMBs', '2'],
            ['Filtered', sim.listFiltered ? 'Yes' : 'No']
          ]
        : isStudyTeamMember
          ? [
              ['Role View', 'Study Team Member'],
              ['Study DSMBs', '2'],
              ['Filtered', sim.listFiltered ? 'Yes' : 'No']
            ]
        : [
            ['DSMBs', sim.entitySaved ? '12' : '11'],
            ['Open Workflows', '4'],
            ['Filtered', sim.listFiltered ? 'Yes' : 'No']
          ];
    const description = isProgramOfficer
      ? 'View DSMB and ISM/SO records for studies assigned to the Program Officer.'
      : isDsmbMember
        ? 'View DSMB and ISM/SO records assigned to the DSMB Member.'
        : isStudyTeamMember
          ? 'View DSMB and ISM/SO oversight records connected to the Study Team Member studies.'
        : 'Manage Data and Safety Monitoring Boards.';
    const searchPlaceholder = isProgramOfficer
      ? 'Search DSMB name, study number, grant number, chair, or PO'
      : isDsmbMember
        ? 'Search DSMB name, study number, meeting, or chair'
        : isStudyTeamMember
          ? 'Search DSMB name, study number, grant number, or chair'
        : 'Search DSMB name, study number, PO, or chair';
    const isStandardDsmbList = !isProgramOfficer && !isDsmbMember && !isStudyTeamMember;
    const actions = isStandardDsmbList
      ? `
          <button type="button" class="btn btn-primary" data-target="member-dashboard-link">Member Approval Package Dashboard</button>
          <button type="button" class="btn btn-primary" data-target="coi-dashboard-link">COI Dashboard</button>
          <button type="button" class="dsmb-add-entity-action" data-target="add-entity"><span>+</span> Add Safety Monitoring Oversight Entity</button>
        `
      : '';
    const listHeader = isStandardDsmbList
      ? `
          <div class="dsmb-list-heading">
            <h3>DSMB List <span class="dsmb-count-badge">${sim.entitySaved ? '70' : '69'} DSMBs</span></h3>
            <button type="button" class="view-ism-action"><span>☷</span> View ISM/SO(s)</button>
          </div>
          <div class="dsmb-list-toolbar">
            <div class="main-controls">
              ${searchInput('list-search', sim.listFiltered, state.formValues['list-search'] || 'DSMB-TRN-001', 'Search')}
              <button type="button" class="btn-secondary filter-button"><span>▼</span> Filter</button>
              <button type="button" class="columns-button"><span>▦</span> Columns <span>⌄</span></button>
            </div>
            <div class="screen-actions">${actions}</div>
          </div>
        `
      : screenHeader('DSMB List', description, meta, actions);

    return `
      <section class="screen-with-header">
        ${listHeader}
        <div class="below-sub-header">
          <div class="list-table-container shadow-1 bg-white rounded">
            <div class="table-controls ${isStandardDsmbList ? 'dsmb-list-controls-hidden' : ''}" data-target="list-search">
              <div class="main-controls">
                ${searchInput('list-search', sim.listFiltered, state.formValues['list-search'] || 'DSMB-TRN-001', searchPlaceholder)}
                <span class="filter-chip">${sim.listFiltered ? 'Filtered results' : isProgramOfficer ? 'Assigned records' : isDsmbMember ? 'My DSMB records' : isStudyTeamMember ? 'My study records' : 'All records'}</span>
              </div>
            </div>
            <div class="table-wrap">
              <table class="table list-table">
            <thead>
              <tr>
                <th>DSMB Name</th>
                <th>Chair</th>
                <th>Study Number</th>
                ${(isProgramOfficer || isStudyTeamMember) ? '<th>Grant Number</th>' : ''}
                ${isProgramOfficer ? '<th>Program Officer</th>' : ''}
                <th>Next Scheduled Meeting</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${sim.entitySaved ? `
                <tr>
                  <td><button type="button" class="link-button" data-target="entity-row">Training DSMB Board 001</button></td>
                  <td>Dr. Chair A</td>
                  <td>TRAIN-STUDY-001</td>
                  ${(isProgramOfficer || isStudyTeamMember) ? '<td>TRAIN-GRANT-001</td>' : ''}
                  ${isProgramOfficer ? '<td>Dr. Program Officer A</td>' : ''}
                  <td>06/18/2026 10:00 AM</td>
                  <td><span class="status-pill good">Active</span></td>
                </tr>
              ` : ''}
              <tr>
                <td><button type="button" class="link-button">Training DSMB Board 002</button></td>
                <td>Dr. Reviewer B</td>
                <td>TRAIN-STUDY-003</td>
                ${(isProgramOfficer || isStudyTeamMember) ? '<td>TRAIN-GRANT-003</td>' : ''}
                ${isProgramOfficer ? '<td>Dr. Program Officer A</td>' : ''}
                <td>05/27/2026 01:00 PM</td>
                <td><span class="status-pill info">Active</span></td>
              </tr>
              <tr>
                <td><button type="button" class="link-button">Training DSMB Board 003</button></td>
                <td>Dr. Reviewer C</td>
                <td>TRAIN-STUDY-004</td>
                ${(isProgramOfficer || isStudyTeamMember) ? '<td>TRAIN-GRANT-004</td>' : ''}
                ${isProgramOfficer ? '<td>Dr. Program Officer A</td>' : ''}
                <td>07/09/2026 11:30 AM</td>
                <td><span class="status-pill warn">COI Due</span></td>
              </tr>
            </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderIsmsoList() {
    const isProgramOfficer = isProgramOfficerFindTraining();
    const isDsmbMember = isDsmbMemberFindTraining();
    const isStudyTeamMember = isStudyTeamMemberFindTraining();
    const description = isProgramOfficer
      ? 'View ISM and Safety Officer records for studies assigned to the Program Officer.'
      : isDsmbMember
        ? 'View ISM and Safety Officer records assigned to the DSMB Member.'
        : isStudyTeamMember
          ? 'View ISM and Safety Officer records connected to the Study Team Member studies.'
        : 'Manage Independent Safety Monitor and Safety Officer records.';
    const meta = isProgramOfficer
      ? [
          ['Role View', 'Program Officer'],
          ['Assigned ISM/SOs', '2'],
          ['Mode', 'ISM/SO']
        ]
      : isDsmbMember
        ? [
            ['Role View', 'DSMB Member'],
            ['Assigned ISM/SOs', '2'],
            ['Mode', 'ISM/SO']
          ]
        : isStudyTeamMember
          ? [
              ['Role View', 'Study Team Member'],
              ['Study ISM/SOs', '2'],
              ['Mode', 'ISM/SO']
            ]
        : [
            ['ISM/SOs', '6'],
            ['Written Reviews', '3'],
            ['Mode', 'ISM/SO']
          ];

    return `
      <section class="screen-with-header">
        ${screenHeader('ISM/SO List', description, meta)}
        <div class="below-sub-header">
          <div class="list-table-container shadow-1 bg-white rounded">
            <div class="table-controls">
              <div class="main-controls">
                <div class="croms-search-control">
                  <span>Search ISM/SO name, study number, grant number, or safety officer</span>
                </div>
                <span class="filter-chip">${isProgramOfficer ? 'Assigned records' : isDsmbMember ? 'My ISM/SO records' : 'All records'}</span>
              </div>
            </div>
            <div class="table-wrap">
              <table class="table list-table">
            <thead>
              <tr>
                <th>ISM/SO Name</th>
                <th>ISM/SO</th>
                <th>Study Number</th>
                ${(isProgramOfficer || isDsmbMember || isStudyTeamMember) ? '<th>Grant Number</th>' : ''}
                ${isProgramOfficer ? '<th>Program Officer</th>' : ''}
                <th>Next Review</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><button type="button" class="link-button" data-target="ismso-row">Training ISM/SO Office 001</button></td>
                <td>Dr. Safety Officer A</td>
                <td>TRAIN-STUDY-005</td>
                ${(isProgramOfficer || isDsmbMember || isStudyTeamMember) ? '<td>TRAIN-GRANT-005</td>' : ''}
                ${isProgramOfficer ? '<td>Dr. Program Officer A</td>' : ''}
                <td>Written Review pending</td>
                <td><span class="status-pill warn">Pending Review</span></td>
              </tr>
              <tr>
                <td><button type="button" class="link-button">ISM/SO-014 Safety Officer Review</button></td>
                <td>Dr. Safety Officer B</td>
                <td>TRAIN-STUDY-006</td>
                ${(isProgramOfficer || isDsmbMember || isStudyTeamMember) ? '<td>TRAIN-GRANT-006</td>' : ''}
                ${isProgramOfficer ? '<td>Dr. Program Officer A</td>' : ''}
                <td>06/03/2026 09:00 AM</td>
                <td><span class="status-pill good">Active</span></td>
              </tr>
            </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderDetails(isIsmso, forcedSection = '') {
    const sim = state.simulation;
    const approvalWorkflowTraining = state.activeTrainingId === 'initiate-document-approval-executive-secretary';
    const title = approvalWorkflowTraining
      ? 'Zimmerman (Nightlight; R01 AG075010)'
      : isIsmso ? 'Training ISM/SO Office 001' : 'Training DSMB (Study Alpha; TRAIN-GRANT-001)';
    const selectedSection = forcedSection
      ? sectionLabel(forcedSection)
      : isIsmso
        ? 'Meetings'
        : 'Go To Section';
    const meetingsExpanded = forcedSection === 'meetings' || sim.meetingsExpanded || isTrainingVariant('create-meeting') || isTrainingVariant('ismso-written-review') || state.activeTrainingId === 'written-review-meeting-executive-secretary';
    const membersExpanded = forcedSection === 'members' || sim.membersExpanded || isTrainingVariant('add-member') || isTrainingVariant('add-adhoc-member');
    const studiesExpanded = forcedSection === 'studies' || sim.studiesExpanded || isTrainingVariant('add-study');
    const documentsExpanded = forcedSection === 'documents' || sim.documentsOpened;
    const coiExpanded = forcedSection === 'coi' || sim.coiPanelOpened;
    const memberApprovalExpanded = forcedSection === 'member-approval';

    return `
      <section class="screen-with-header">
        ${detailsHeader(title, approvalWorkflowTraining ? [
          ['DSMB Chair', 'Doe, John L'],
          ['Last Completed Meeting', '07/29/2026 09:23 AM - 10:23 AM ET'],
          ['Next Scheduled Meeting', '07/31/2026 12:00 PM - 01:00 PM ET']
        ] : [
          [isIsmso ? 'ISM/SO' : 'DSMB Chair', isIsmso ? 'Dr. Safety Officer A' : 'Dr. Chair A'],
          ['PO', 'Dr. Program Officer A'],
          ['Last Completed Meeting', '02/19/2026 12:00 PM - 01:30 PM ET'],
          ['Next Scheduled Meeting', sim.meetingCreated ? '07/15/2026 10:00 AM - 12:00 PM ET' : 'N/A']
        ], approvalWorkflowTraining ? 'Documents' : selectedSection)}
        <div class="below-sub-header">
          <div id="editStudyGroup" data-target="details-panels">
            ${detailAccordion('Meetings', approvalWorkflowTraining ? '8' : sim.meetingCreated || isFindSpecificMeetingTraining() ? '1' : '0', 'meetings-panel', meetingsExpanded, renderMeetingsPanel(isIsmso))}
            ${detailAccordion('Key Stakeholders', approvalWorkflowTraining ? '50' : sim.memberAdded || sim.adhocAdded ? '34' : '33', 'members-panel', membersExpanded, renderMembersPanel())}
            ${detailAccordion('Studies', approvalWorkflowTraining ? '3' : sim.studyAdded ? '2' : '1', 'studies-panel', studiesExpanded, renderStudiesPanel())}
            ${detailAccordion('Documents', approvalWorkflowTraining ? sim.documentSaved ? '8' : '7' : sim.documentSaved ? '4' : '3', 'documents-panel', documentsExpanded, renderDocumentsPanel())}
            ${detailAccordion('Conflict of Interest', approvalWorkflowTraining ? '6' : sim.coiCreated ? '5' : '4', 'coi-panel', coiExpanded, renderCoiDetailsPanel())}
            ${detailAccordion('Member Approval', '0', '', memberApprovalExpanded, renderMemberApprovalPanel())}
          </div>
        </div>
      </section>
    `;
  }

  function renderMeetingsPanel(isIsmso) {
    const sim = state.simulation;
    const meetingType = isIsmso ? 'Written Review' : 'Bi-Annual Review';
    const conduct = isIsmso ? 'Written Email Review' : 'Virtual';
    const showPublishedAccessMeeting = state.activeTrainingId === 'access-meetings-program-officer';
    const showPreparedMeeting = isTrainingVariant('build-agenda') || isTrainingVariant('publish-meeting');
    const showFindSpecificMeeting = isFindSpecificMeetingTraining();
    const rows = [];

    if (showPublishedAccessMeeting || showPreparedMeeting) {
      rows.push([
        `<button type="button" class="link-button" data-target="${showPreparedMeeting ? 'meeting-title' : 'specific-meeting-link'}">02/19/2026 12:00 PM - 01:30 PM ET</button>`,
        'TRAIN-STUDY-001',
        'Training Study Alpha',
        'Virtual',
        'Safety Review',
        'Secure web conference link',
        `<span class="status-pill good" data-target="${showPreparedMeeting ? 'meeting-title' : 'published-meeting-status'}">Published</span>`
      ]);
    }

    if (sim.meetingCreated || showFindSpecificMeeting) {
      rows.push([
        '<button type="button" class="link-button" data-target="new-meeting-link">06/18/2026 10:00 AM - 12:00 PM ET</button>',
        'TRAIN-STUDY-001',
        'Training Study Alpha',
        conduct,
        meetingType,
        isIsmso ? 'Written materials packet' : 'Secure web conference link',
        `<span class="status-pill ${statusClass(sim.meetingStatus)}" data-target="meeting-status">${escapeHtml(sim.meetingStatus)}</span>`
      ]);
    }

    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Meetings', `
          <button type="button" class="inline-action">Export Meetings</button>
          <button type="button" class="inline-action add" data-target="add-meeting">+ Add Meeting</button>
        `)}
        ${cromsTable({
          range: rows.length ? `1-${rows.length} of ${rows.length}` : '0-0 of 0',
          columns: ['Meeting Date / Time (ET)', 'Study Number', 'Study Title', 'Conduct Mode', 'Meeting Type', 'In Person/Virtual Details', 'Meeting Status'],
          rows,
          emptyColumns: 7
        })}
      </div>
    `;
  }

  function renderMembersPanel() {
    const sim = state.simulation;
    const dsmbRows = [
      ['Dr. Chair A', 'DSMB Chair', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET', kebabButton()],
      ['Dr. Reviewer B', 'DSMB Member', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET', kebabButton()],
      ['Dr. Reviewer C', 'DSMB Member', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET', kebabButton()],
      ['Dr. Reviewer D', 'DSMB Member', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET', kebabButton()]
    ];

    if (sim.memberAdded) {
      dsmbRows.push([
        '<button type="button" class="link-button" data-target="member-row-new">Dr. Reviewer A</button>',
        'DSMB Member',
        'TRAIN-STUDY-001',
        'N/A',
        '07/15/2026 10:00 AM - 12:00 PM ET',
        kebabButton()
      ]);
    }

    const adhocRows = sim.adhocAdded
      ? [[
          '<button type="button" class="link-button" data-target="adhoc-row-new">Dr. Ad Hoc Reviewer A</button>',
          'Ad Hoc DSMB Member',
          'TRAIN-STUDY-001',
          'N/A',
          '07/15/2026 10:00 AM - 12:00 PM ET',
          kebabButton()
        ]]
      : [];

    return `
      <div class="detail-subsection">
        ${sectionTableHeader('DSMB Members', '<button type="button" class="inline-action add" data-target="add-member">+ Add Member</button>')}
        ${cromsTable({
          rowsPerPage: '10',
          range: `1-${dsmbRows.length} of ${dsmbRows.length}`,
          columns: ['Name', 'Role', 'Associated Study Number', 'Last Meeting Attended Date / Time (ET)', 'Next Meeting Scheduled Date / Time (ET)', 'Actions'],
          rows: dsmbRows
        })}
      </div>
      <div class="detail-subsection">
        ${sectionTableHeader('Ad Hoc DSMB Members')}
        ${cromsTable({
          rowsPerPage: '10',
          range: adhocRows.length ? '1-1 of 1' : '0-0 of 0',
          columns: ['Name', 'Role', 'Associated Study Number', 'Last Meeting Attended Date / Time (ET)', 'Next Meeting Scheduled Date / Time (ET)', 'Actions'],
          rows: adhocRows,
          emptyColumns: 6
        })}
      </div>
      <div class="detail-subsection">
        ${sectionTableHeader('Study Team Members')}
        ${cromsTable({
          rowsPerPage: '20',
          range: '1-3 of 3',
          columns: ['Name', 'Role', 'Associated Study Number', 'Last Meeting Attended Date / Time (ET)', 'Next Meeting Scheduled Date / Time (ET)'],
          rows: [
            ['Dr. Study PI A', 'Study PI', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET'],
            ['Study Coordinator A', 'Research Coordinator', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET'],
            ['Dr. Study Co-PI A', 'Co-Principal Investigator', 'TRAIN-STUDY-001', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET']
          ]
        })}
      </div>
    `;
  }

  function renderStudiesPanel() {
    const sim = state.simulation;
    const rows = [
      ['TRAIN-STUDY-001', 'Training Study Alpha', 'Recruiting', 'Dr. Program Officer A', '02/19/2026 12:00 PM - 01:30 PM ET', '07/15/2026 10:00 AM - 12:00 PM ET', kebabButton()]
    ];

    if (sim.studyAdded) {
      rows.push([
        '<button type="button" class="link-button" data-target="studies-row-new">TRAIN-STUDY-002</button>',
        'Training Study Beta',
        'Active',
        'Dr. Program Officer B',
        'N/A',
        'N/A',
        kebabButton()
      ]);
    }

    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Studies', '<button type="button" class="inline-action add" data-target="add-study">+ Add Study</button>')}
        ${cromsTable({
          rowsPerPage: '10',
          range: `1-${rows.length} of ${rows.length}`,
          columns: ['Study Number', 'Study Title', 'Study Status', 'PO Name', 'Last Meeting Attended Date / Time (ET)', 'Next Meeting Scheduled Date / Time (ET)', 'Actions'],
          rows
        })}
      </div>
    `;
  }

  function documentMenu(fileName, rowTargetId = '', includeCheckActions = false, includeApprovalAction = false) {
    const sim = state.simulation;
    const menuTarget = rowTargetId || 'document-menu';
    const shouldShowMenu = includeCheckActions && (
      isCurrentTarget('document-checkout') ||
      isCurrentTarget('document-checkin') ||
      sim.documentCheckedOut
    ) || includeApprovalAction && isCurrentTarget('document-review-action');
    const checkAction = sim.documentCheckedOut
      ? '<button type="button" class="document-menu-item" data-target="document-checkin">Check In</button>'
      : '<button type="button" class="document-menu-item" data-target="document-checkout">Check Out</button>';
    const approvalActionLabel = isTrainingVariant('approve-document') ? 'Approval Workflow' : 'Initiate Document Approval';
    const approvalAction = includeApprovalAction
      ? `<button type="button" class="document-menu-item" data-target="document-review-action">${escapeHtml(approvalActionLabel)}</button>`
      : '';

    return `
      <div class="document-menu-wrap ${shouldShowMenu ? 'open' : ''}">
        <button type="button" class="document-chip" data-target="${escapeHtml(menuTarget)}">
          <span class="document-chip-label">${escapeHtml(fileName)}</span>
          <span class="document-download-icon" aria-hidden="true">⇩</span>
          <span class="document-caret" aria-hidden="true">⌄</span>
        </button>
        ${shouldShowMenu ? `
          <div class="document-dropdown">
            <button type="button" class="document-menu-item">Download</button>
            ${includeCheckActions ? checkAction : ''}
            ${includeApprovalAction ? '<button type="button" class="document-menu-item">Check Out</button>' : ''}
            ${includeApprovalAction ? '<button type="button" class="document-menu-item">Delete</button>' : ''}
            ${includeCheckActions && sim.documentCheckedOut ? '<button type="button" class="document-menu-item">Discard Check Out</button>' : ''}
            <button type="button" class="document-menu-item">Version History</button>
            ${approvalAction}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderDocumentsPanel() {
    const sim = state.simulation;
    const checkInOutTraining = isTrainingVariant('checkin-document-chair') || isTrainingVariant('checkin-document-program-officer') || isTrainingVariant('check-out-document') || isTrainingVariant('check-in-document');
    const documentApprovalTraining = isTrainingVariant('approve-document');
    const approvalWorkflowTraining = state.activeTrainingId === 'initiate-document-approval-executive-secretary';
    const newDocumentName = approvalWorkflowTraining || documentApprovalTraining ? 'agenda doc 01.docx' : 'Safety_Review_Charter.pdf';
    const newDocumentCategory = approvalWorkflowTraining || documentApprovalTraining ? 'Clarification Memo' : 'Charter';
    const checkoutStatus = sim.documentCheckedIn
      ? '<span class="status-pill good">Checked In</span>'
      : sim.documentCheckedOut
        ? '<span class="status-pill info">Checked Out</span>'
        : '';
    const primaryDocumentMenu = documentMenu(
      'Protocol_CRS2408_Deidentified.pdf',
      sim.documentSaved ? 'document-row-new' : 'published-document-row',
      checkInOutTraining && !sim.documentSaved
    );
    const reviewStatus = sim.documentApprovalSubmitted
      ? 'Approved'
      : sim.documentReviewInitiated
        ? (documentApprovalTraining || approvalWorkflowTraining) ? 'Pending Approval' : 'Processing'
      : sim.validationFailed
        ? 'Needs Fix'
        : 'Not Initiated';
    const reviewClass = sim.documentApprovalSubmitted ? 'good' : sim.documentReviewInitiated ? 'info' : sim.validationFailed ? 'warn' : 'neutral';
    const documentAction = documentApprovalTraining
      ? kebabButton()
      : approvalWorkflowTraining
        ? kebabButton()
      : `<button type="button" class="primary-action small" data-target="document-review-action">Initiate Review</button>`;
    const rows = approvalWorkflowTraining ? [
      [
        documentMenu('Doc Type.doc'),
        'DSMB Meeting Summary and Recommendations',
        'DSMB',
        'DN-10231',
        '07/29/2026 09:23 AM - 10:23 AM ET',
        'Final',
        '1',
        '07/29/2026',
        '07/29/2026 09:23 AM ET',
        '<span class="status-pill good">Completed</span>',
        '',
        kebabButton()
      ],
      [
        documentMenu('agenda doc 01.docx'),
        'Clarification Memo',
        'DSMB',
        'DGCG-10737',
        '07/29/2026 09:23 AM - 10:23 AM ET',
        'Final',
        '1',
        '07/29/2026',
        '07/29/2026 09:24 AM ET',
        '<span class="status-pill good">Completed</span>',
        '',
        kebabButton()
      ],
      [
        documentMenu('CROMS-Studies (31).xlsx'),
        'Other',
        'DSMB',
        'DGCG-10737',
        '07/31/2026 12:00 PM - 01:00 PM ET',
        'Draft',
        '1',
        '07/30/2026',
        '07/30/2026 03:36 PM ET',
        '<span class="status-pill neutral">Not Initiated</span>',
        '',
        kebabButton()
      ]
    ] : [
      [
        primaryDocumentMenu,
        'Protocol(s)',
        'DSMB',
        'TRAIN-STUDY-001',
        '',
        'Final',
        '1',
        '02/20/2026',
        '02/20/2026 09:23 AM ET',
        `<span class="status-pill ${reviewClass}" data-target="document-review-status">${escapeHtml(reviewStatus)}</span>`,
        `<button type="button" class="link-button" data-target="document-next-reviewers">NIA PO; DSMB Chair</button>`,
        checkInOutTraining ? checkoutStatus : documentAction
      ],
      [
        documentMenu('DSMP_CRS2408_Deidentified.pdf'),
        'Data and Safety Monitoring Plan (DSMP)',
        'DSMB',
        'TRAIN-STUDY-001',
        '',
        'Final',
        '1',
        '02/20/2026',
        '02/20/2026 09:22 AM ET',
        '<span class="status-pill good">Completed</span>',
        '',
        kebabButton()
      ],
      [
        documentMenu('DSMB_Charter_CRS2408.pdf'),
        'Charter',
        'DSMB',
        'TRAIN-STUDY-001',
        '',
        'Final',
        '1',
        '02/20/2026',
        '02/20/2026 09:22 AM ET',
        '<span class="status-pill good">Completed</span>',
        '',
        kebabButton()
      ]
    ];

    if (sim.documentSaved) {
      rows.unshift([
        documentMenu(newDocumentName, 'document-row-new', checkInOutTraining, approvalWorkflowTraining || documentApprovalTraining),
        newDocumentCategory,
        'DSMB',
        approvalWorkflowTraining ? 'DGCG-10737' : 'TRAIN-STUDY-001',
        approvalWorkflowTraining ? '07/31/2026 12:00 PM - 01:00 PM ET' : '',
        approvalWorkflowTraining || documentApprovalTraining ? 'Final' : 'Draft',
        '1',
        approvalWorkflowTraining ? '07/30/2026' : '05/06/2026',
        approvalWorkflowTraining ? '07/30/2026 03:36 PM ET' : '05/06/2026 02:15 PM ET',
        `<span class="status-pill ${reviewClass}" data-target="document-review-status">${escapeHtml(reviewStatus)}</span>`,
        `<button type="button" class="link-button" data-target="document-next-reviewers">${sim.nextReviewersReviewed ? 'Reviewer list reviewed' : 'NIA PO; DSMB Chair'}</button>`,
        checkInOutTraining ? checkoutStatus : documentAction
      ]);
    }

    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Documents', '<button type="button" class="inline-action add" data-target="add-document">+ Add Document</button>')}
        ${cromsTable({
          rowsPerPage: '10',
          range: `1-${rows.length} of ${rows.length}`,
          columns: ['Document', 'Document Category', 'Document Tier', 'Study Number', 'Meeting', 'Document Status', 'Version No.', 'Version Date', 'Uploaded Date / Time (ET)', 'Review Status', 'Next Reviewers', 'Actions'],
          rows,
          wide: true
        })}
      </div>
    `;
  }

  function renderCoiDetailsPanel() {
    const sim = state.simulation;
    const firstReviewerRow = {
      targetId: isTrainingVariant('submit-coi') ? 'coi-row' : '',
      cells: ['<button type="button" class="link-button">Dr. Reviewer A</button>', 'Annual', 'TRAIN-STUDY-001', 'Training Study Alpha', 'COI Review Completed', '02/26/2026 01:40 PM ET', 'Serve as DSMB Member', coiRowActions(false)]
    };
    const rows = [
      firstReviewerRow,
      ['<button type="button" class="link-button">Dr. Chair A</button>', 'Annual', 'TRAIN-STUDY-001', 'Training Study Alpha', 'COI Review Completed', '02/18/2026 01:26 PM ET', 'Serve as DSMB Member', coiRowActions(false)],
      ['<button type="button" class="link-button">Dr. Reviewer B</button>', 'Annual', 'TRAIN-STUDY-001', 'Training Study Alpha', 'COI Review Completed', '02/18/2026 01:24 PM ET', 'Serve as DSMB Member', coiRowActions(false)],
      ['<button type="button" class="link-button">Dr. Reviewer C</button>', 'Annual', 'TRAIN-STUDY-001', 'Training Study Alpha', 'COI Review Completed', '02/18/2026 01:20 PM ET', 'Serve as DSMB Member', coiRowActions(false)]
    ];

    if (sim.coiCreated) {
      rows.unshift({
        targetId: isTrainingVariant('submit-coi') ? 'coi-row' : '',
        cells: [
          '<button type="button" class="link-button">Dr. Reviewer A</button>',
          'Ad Hoc',
          'TRAIN-STUDY-001',
          'Training Study Alpha',
          sim.coiSubmitted ? 'COI Submitted' : 'Draft',
          sim.coiSubmitted ? '05/12/2026 02:34 PM ET' : 'N/A',
          'Pending Review',
          coiRowActions(false)
        ]
      });
    }

    if ((isTrainingVariant('report-coi') || isTrainingVariant('initiate-coi-executive-secretary')) && sim.adhocAdded && !sim.coiCreated) {
      rows.unshift([
        '<button type="button" class="link-button">Dr. Ad Hoc Reviewer A</button>',
        'Initial',
        'TRAIN-STUDY-001',
        'Training Study Alpha',
        'Not Initiated',
        'N/A',
        '',
        coiRowActions(true)
      ]);
    }

    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Conflict of Interest (Current)')}
        ${cromsTable({
          rowsPerPage: '10',
          range: `1-${Math.min(rows.length, 4)} of ${rows.length}`,
          extras: '<label class="show-all-control"><span class="fake-checkbox"></span> Show All</label>',
          columns: ['Member Name', 'COI Type', 'Study Number', 'Study Title', 'COI Status', 'COI Status Date / Time (ET)', 'COI Review Outcome', 'Actions'],
          rows
        })}
      </div>
    `;
  }

  function coiRowActions(active) {
    if (!active) {
      return kebabButton();
    }

    const menuOpen = state.simulation.coiActionMenuOpened || isCurrentTarget('coi-initiate-member-approval');

    return `
      <div class="coi-row-action-wrap">
        <button type="button" class="row-kebab" aria-label="Row actions" data-target="report-coi">⋮</button>
        ${menuOpen ? `
          <div class="coi-row-action-menu">
            <button type="button" data-target="coi-initiate-member-approval">Initiate COI for Member Approval</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderMemberApprovalPanel() {
    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Members')}
        ${cromsTable({
          rowsPerPage: '10',
          range: '0-0 of 0',
          columns: ['Member Name', 'Study Number', 'Study Title', 'Member Approval Status', 'Member Approval Status Date / Time (ET)', 'Member Approval Review Outcome', 'Member Approval Comments', 'Actions'],
          rows: [],
          emptyColumns: 8
        })}
      </div>
    `;
  }

  function renderEntityModal() {
    const sim = state.simulation;

    return modal('Add Safety Monitoring Oversight Entity', `
      <p class="entity-required-note">Fields with asterisks (*) are required</p>
      <div class="entity-modal-form">
        <div class="entity-form-section entity-type-section">
          ${selectField('entity-type', 'Type*', sim.entityTypeSelected ? 'DSMB' : '', 'Select Type', ['DSMB', 'ISM/SO', 'Safety Officer'])}
        </div>
        <div class="entity-form-section">
          ${textField('entity-name', 'Name*', sim.entityNameEntered, 'Training DSMB Board 001', '⌕')}
          <small class="entity-char-count">CHARACTERS LEFT: 200</small>
        </div>
        <div class="entity-form-section entity-study-section">
          <div>
            ${lookupField('entity-study', 'Study Number - Title - Grant Number - Project Title*', 'Search Studies', sim.entityStudySelected ? 'TRAIN-STUDY-001 selected' : '', [
              'TRAIN-STUDY-001 - Training Study Alpha - TRAIN-GRANT-001',
              'TRAIN-STUDY-003 - Training Study Gamma - TRAIN-GRANT-003',
              'TRAIN-STUDY-004 - Training Study Delta - TRAIN-GRANT-004'
            ])}
          </div>
          <button type="button" class="entity-study-add" aria-label="Add selected study">+</button>
          <div class="entity-study-preview">${sim.entityStudySelected ? 'TRAIN-STUDY-001 - Training Study Alpha' : ''}</div>
        </div>
      </div>
      <div class="modal-actions entity-modal-actions">
        <button type="button" class="btn-secondary entity-cancel">▣&nbsp; Cancel</button>
        <button type="button" class="primary-action" data-target="entity-save">Save</button>
      </div>
    `, true);
  }

  function renderStudyModal() {
    const sim = state.simulation;

    return modal('Add Study', `
      <p class="entity-required-note">Fields with asterisks (*) are required</p>
      <div class="study-modal-search">
        ${lookupField('study-search', 'Study Number - Title - Grant Number - Project Title*', 'Search Studies', sim.studySelected ? 'TRAIN-STUDY-002 selected' : '', [
          'TRAIN-STUDY-002 - Training Study Beta - TRAIN-GRANT-002',
          'TRAIN-STUDY-001 - Training Study Alpha - TRAIN-GRANT-001',
          'TRAIN-STUDY-003 - Training Study Gamma - TRAIN-GRANT-003'
        ])}
      </div>
      <div class="modal-actions entity-modal-actions">
        <button type="button" class="btn-secondary entity-cancel">▣&nbsp; Cancel</button>
        <button type="button" class="primary-action" data-target="study-save">▣&nbsp; Add</button>
      </div>
    `, true);
  }

  function renderMemberModal(isAdhoc) {
    const sim = state.simulation;

    if (isAdhoc) {
      return modal('Add Member', `
        <p class="entity-required-note">Fields with asterisks (*) are required</p>
        <div class="member-modal-fields">
          ${lookupField('adhoc-person', 'Name*', 'Search Name', sim.adhocSelected ? 'Dr. Ad Hoc Reviewer A selected' : '', [
            'Dr. Ad Hoc Reviewer A - External Reviewer',
            'Dr. Reviewer A - Neurology',
            'Dr. Safety Officer A - Safety Officer'
          ])}
          ${selectField('adhoc-role', 'Role*', sim.adhocRoleSelected ? 'Ad Hoc DSMB Member' : '', 'Select Role', [
            'DSMB Member',
            'DSMB Chair',
            'Ad Hoc DSMB Member'
          ])}
        </div>
        <div class="modal-actions entity-modal-actions">
          <button type="button" class="btn-secondary entity-cancel">Cancel</button>
          <button type="button" class="primary-action" data-target="adhoc-save">Add</button>
        </div>
      `, true);
    }

    return modal('Add Member', `
      <p class="entity-required-note">Fields with asterisks (*) are required</p>
      <div class="member-modal-fields">
        ${lookupField('member-person', 'Name*', 'Search Name', sim.memberSelected ? 'Dr. Reviewer A selected' : '', [
          'Dr. Reviewer A - Neurology',
          'Dr. Chair A - Geriatrics',
          'Dr. Ad Hoc Reviewer A - External Reviewer'
        ])}
        ${selectField('member-role', 'Role*', sim.memberRoleSelected ? 'DSMB Member' : '', 'Select Role', [
          'DSMB Chair',
          'DSMB Member',
          'NIA Program Official',
          'Study Team'
        ])}
      </div>
      <div class="modal-actions entity-modal-actions">
        <button type="button" class="btn-secondary entity-cancel">Cancel</button>
        <button type="button" class="primary-action" data-target="member-save">Add</button>
      </div>
    `, true);
  }

  function renderMeetingModal() {
    const sim = state.simulation;
    const written = isTrainingVariant('ismso-written-review') || state.activeTrainingId === 'written-review-meeting-executive-secretary';

    return modal('Add New Meeting', `
      <p class="entity-required-note">Fields with asterisks (*) are required</p>
      <div class="meeting-modal-form">
        <div class="meeting-form-row meeting-date-row" data-target="meeting-date-time">
          <label class="meeting-date-control">
            <span>Meeting Start Date/Time*</span>
            <div><strong>MM/DD/YYYY</strong><b>▣</b><strong>10:00 AM</strong><b>◷</b></div>
          </label>
          <label class="meeting-date-control">
            <span>Meeting End Date/Time*</span>
            <div><strong>MM/DD/YYYY</strong><b>▣</b><strong>12:00 PM</strong><b>◷</b></div>
          </label>
        </div>
        <div class="meeting-form-row">
          ${selectField('meeting-type', 'Meeting Type', sim.meetingTypeSelected ? 'Safety Review' : '', 'Select Meeting Type', [
            'Administrative',
            'Initial Meeting',
            'Safety Review',
            'Closeout'
          ])}
          ${selectField(written ? 'written-conduct' : 'meeting-conduct', 'Meeting Conduct Mode*', sim.writtenConductSelected ? 'Written Email Review' : sim.meetingConductSelected ? 'Virtual' : '', 'Select Meeting Conduct Mode', [
            'Virtual',
            'In Person',
            'Written Email Review'
          ])}
        </div>
        <label class="meeting-details-control">
          <span>In Person/Virtual Details*</span>
          <textarea readonly></textarea>
          <small>CHARACTERS LEFT: 1000</small>
        </label>
      </div>
      <div class="modal-actions entity-modal-actions">
        <button type="button" class="btn-secondary entity-cancel">Cancel</button>
        <button type="button" class="primary-action" data-target="meeting-save">Save</button>
      </div>
    `, true);
  }

  function renderMeetingDetails() {
    const sim = state.simulation;
    const isIsmso = isTrainingVariant('ismso-written-review') || state.activeTrainingId === 'written-review-meeting-executive-secretary' || sim.isIsmso;
    const actionButtons = meetingActionButtons();
    const statusHtml = `<button type="button" class="status-pill ${statusClass(sim.meetingStatus)}" data-target="meeting-status">${escapeHtml(sim.meetingStatus)}</button>`;
    const conductExpanded = sim.conductExpanded;
    const infoExpanded = isTrainingVariant('create-meeting');
    const runMeetingTraining = isTrainingVariant('run-meeting');
    const agendaExpanded = sim.agendaExpanded || sim.agendaAdded || isTrainingVariant('workflow-recovery') || runMeetingTraining;
    const participantsExpanded = sim.participantsExpanded;
    const meetingPublishTraining = state.activeTrainingId === 'create-meeting-executive-secretary' || state.activeTrainingId === 'written-review-meeting-executive-secretary';
    const agendaCount = meetingPublishTraining ? '9' : sim.agendaAdded ? '3' : '0';
    const participantCount = runMeetingTraining ? '45' : meetingPublishTraining ? '39' : '11';
    const meetingTitle = meetingPublishTraining
      ? '07/31/2026 12:00 PM - 01:00 PM ET'
      : isIsmso
        ? '07/15/2026 09:00 AM - 10:00 AM ET'
        : '07/15/2026 10:00 AM - 12:00 PM ET';
    const meetingEntityName = meetingPublishTraining
      ? 'Zimmerman (Nightlight; R01 AG075010)'
      : isIsmso
        ? 'Training ISM/SO Office 001'
        : 'Training DSMB (Study Alpha; TRAIN-GRANT-001)';
    const meetingChair = meetingPublishTraining
      ? 'Doe, John L'
      : isIsmso
        ? 'Dr. Safety Officer A'
        : 'Dr. Chair A';
    const meetingPo = meetingPublishTraining ? 'Nellissery, Maggie J' : 'Dr. Program Officer A';
    const sectionPickerLabel = meetingPublishTraining && participantsExpanded ? 'Participants' : 'Go To Section';

    return `
      <section>
        ${detailsHeader(meetingTitle, [
          ['DSMB Name', meetingEntityName],
          ['DSMB Chair', meetingChair],
          ['PO', meetingPo],
          ['Meeting Status', statusHtml]
        ], sectionPickerLabel, actionButtons, true)}
        <div class="below-sub-header meeting-information-panel-group" data-target="meeting-information-panels">
          ${detailAccordion('Meeting Conduct Mode', '', 'conduct-panel', conductExpanded, renderMeetingConductMode(isIsmso))}
          ${detailAccordion('Information', '', '', infoExpanded, renderMeetingInformationPanel())}
          ${detailAccordion('Agenda', agendaCount, 'agenda-panel', agendaExpanded, renderAgendaDetailsPanel(isIsmso))}
          ${detailAccordion('Participants', participantCount, 'participants-panel', participantsExpanded, renderParticipantsPanel())}
          ${detailAccordion('View Meeting Documents', sim.documentSaved ? '1' : '0', 'documents-panel', false, '')}
          ${detailAccordion('Meeting Notifications', sim.emailDraftSaved ? '4' : '0', '', sim.meetingStatus === 'Published' || sim.meetingStatus === 'Completed', renderMeetingNotificationsPanel())}
        </div>
      </section>
    `;
  }

  function meetingActionButtons() {
    const sim = state.simulation;
    const buttons = [];

    if (['Draft', 'Pending Republish'].includes(sim.meetingStatus)) {
      buttons.push('<button type="button" class="primary-action" data-target="draft-email">Draft Email</button>');
    }

    if (sim.meetingStatus === 'Published') {
      buttons.push('<button type="button" class="primary-action" data-target="start-meeting">Start Meeting</button>');
      buttons.push('<button type="button" class="secondary-action">Revise</button>');
      buttons.push('<button type="button" class="secondary-action">Cancel</button>');
    }

    if (sim.meetingStatus === 'In Progress') {
      buttons.push('<button type="button" class="primary-action" data-target="end-meeting">End Meeting</button>');
    }

    return buttons.join('');
  }

  function renderConductBody() {
    return renderMeetingConductMode(false);
  }

  function renderMeetingConductMode(isIsmso) {
    const sim = state.simulation;

    return `
      <p class="required-note">Fields with asterisks (*) are required</p>
      <div class="croms-form-panel">
        ${selectField(isIsmso ? 'written-conduct' : 'meeting-conduct', 'Meeting Conduct Mode *', isIsmso ? 'Written Email Review' : 'Virtual', 'Select Meeting Conduct Mode', [
          'Virtual',
          'In Person',
          'Written Email Review'
        ], true)}
      </div>
      <div class="croms-form-panel">
        <label class="field-label">In Person/Virtual Details *</label>
        <textarea class="readonly-textarea" readonly>${isIsmso ? 'Written review instructions and materials distributed by email.' : 'Secure web conference link and dial-in instructions.'}</textarea>
        <div class="char-counter">CHARACTERS LEFT: ${isIsmso ? '941' : '952'}</div>
      </div>
      <div class="form-actions nav-actions">
        <button type="button" class="secondary-action">Previous</button>
        <button type="button" class="secondary-action">Next</button>
      </div>
    `;
  }

  function renderMeetingInformationPanel() {
    return `
      <p class="required-note">Fields with asterisks (*) are required</p>
      <div class="croms-form-panel two-column-fields">
        ${readOnlyField('Meeting Start Date/Time *', '07/15/2026, 10:00 AM')}
        ${readOnlyField('Meeting End Date/Time *', '07/15/2026, 12:00 PM')}
      </div>
      <div class="croms-form-panel">
        ${selectField('meeting-type', 'Meeting Type', state.simulation.meetingTypeSelected ? 'Safety Review' : '', 'Select Meeting Type', [
          'Initial Meeting',
          'Safety Review',
          'Bi-Annual Review',
          'Closeout'
        ], true)}
      </div>
      <div class="form-actions nav-actions">
        <button type="button" class="secondary-action">Previous</button>
        <button type="button" class="secondary-action">Next</button>
      </div>
    `;
  }

  function renderAgendaDetailsPanel(isIsmso) {
    const sim = state.simulation;
    const rows = sim.agendaAdded
      ? [
          ['<button type="button" class="link-button" data-target="agenda-row-new">07/15/2026, 10:00 AM ET</button>', 'Open Session', 'Meeting welcome and open-session review', 'Study Specific', 'TRAIN-STUDY-001', 'Dr. Program Officer A', 'Open', 'Bi-Annual Review', agendaActions(5)],
          ['07/15/2026, 10:45 AM ET', 'Closed Session Part I', 'Review closed-session materials and safety data', 'Study Specific', 'TRAIN-STUDY-001', 'Dr. Program Officer A', 'Closed', 'Bi-Annual Review', agendaActions(4)],
          ['07/15/2026, 11:15 AM ET', 'Closed Session Part II', 'Discuss recommendations and action items', 'Study Specific', 'TRAIN-STUDY-001', 'Dr. Program Officer A', 'Closed', 'Bi-Annual Review', agendaActions(0)]
        ]
      : [];

    if (isIsmso && !sim.agendaAdded) {
      rows.push(['07/15/2026, 09:00 AM ET', 'Written Review Materials', 'Review packet and submit written recommendation', 'Study Specific', 'TRAIN-STUDY-001', 'Dr. Program Officer A', 'Written', 'Written Review', agendaActions(0)]);
    }

    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Agenda Items', '<button type="button" class="inline-action add" data-target="add-agenda">+ Add Agenda Item</button>')}
        ${cromsTable({
          rowsPerPage: '10',
          range: rows.length ? `1-${rows.length} of ${rows.length}` : '0-0 of 0',
          columns: ['Date/Time', 'Agenda Title', 'Description', 'Agenda Type', 'Study Number', 'PO Name', 'Session Type', 'Discussion Type', 'Actions'],
          rows,
          emptyColumns: 9
        })}
      </div>
      <div class="form-actions nav-actions">
        <button type="button" class="secondary-action">Previous</button>
        <button type="button" class="secondary-action">Next</button>
      </div>
    `;
  }

  function agendaActions(count) {
    return `
      <div class="agenda-actions">
        <button type="button" class="icon-action" data-target="attendance-capture" aria-label="Capture attendance"><span aria-hidden="true">⇪</span>${count ? `<b>${escapeHtml(count)}</b>` : ''}</button>
        <button type="button" class="icon-action" aria-label="Manage participants"><span aria-hidden="true">♟</span></button>
        <button type="button" class="icon-action" aria-label="Comments"><span aria-hidden="true">●</span></button>
      </div>
    `;
  }

  function renderParticipantsPanel() {
    if (isTrainingVariant('run-meeting')) {
      return `
        <p class="participant-note">At least one agenda item is required before participants are added.</p>
        <div class="detail-subsection">
          ${sectionTableHeader('DSMB Members', '<button type="button" class="inline-action add">+ Add Participant</button>')}
          ${cromsTable({
            rowsPerPage: '20',
            range: '1-2 of 2',
            columns: ['Name', 'DN-10231 - Draft - Closed[Annual Review]', 'Actions'],
            rows: [
              ['Doe, John L (DSMB Chair)', toggleSwitch(true, 'agenda-access-toggle'), ''],
              ['Potter, Harry', toggleSwitch(true), kebabButton()]
            ],
            wide: true
          })}
        </div>
        <div class="detail-subsection">
          ${sectionTableHeader('Ad Hoc DSMB Members')}
          ${cromsTable({
            rowsPerPage: '20',
            range: '0-0 of 0',
            columns: ['Name', 'DN-10231 - Draft - Closed[Annual Review]', 'Actions'],
            rows: [{ cells: ['', 'There are no results', ''], targetId: '' }],
            wide: true
          })}
        </div>
        <div class="detail-subsection">
          ${sectionTableHeader('Study Team Members')}
          ${cromsTable({
            rowsPerPage: '20',
            range: '1-3 of 3',
            columns: ['Name', 'DN-10231 - Draft - Closed[Annual Review]', 'Actions'],
            rows: [
              ['Czaja, Sara (Study PI)', toggleSwitch(false), ''],
              ['Harvey, Philip (Study PI)', toggleSwitch(false), ''],
              ['Zimmerman, Sheryl (Study PI)', toggleSwitch(false), kebabButton()]
            ],
            wide: true
          })}
        </div>
      `;
    }

    const agendaColumns = [
      'DGCG-10737 - Parent Moral Distress - Open[Bi-Annual Review]',
      'DGCG-10737 - Parent Moral Distress - Closed[Bi-Annual Review]',
      'DGCG-10737 - Parent Moral Distress - Closed[Bi-Annual Review]',
      'DGCG-10737 - Meaning-Centered Psychotherapy - Open[Bi-Annual Review]',
      'DGCG-10737 - Meaning-Centered Psychotherapy - Closed[Bi-Annual Review]'
    ];
    const participantColumns = ['Name', ...agendaColumns];
    const emptyParticipantRows = [{
      cells: ['', '', '', '', '', 'There are no results'],
      targetId: ''
    }];

    return `
      <p class="participant-note">At least one agenda item is required before participants are added.</p>
      <div class="detail-subsection">
        ${sectionTableHeader('DSMB Members')}
        ${cromsTable({
          rowsPerPage: '20',
          range: '0-0 of 0',
          columns: participantColumns,
          rows: emptyParticipantRows,
          wide: true
        })}
      </div>
      <div class="detail-subsection">
        ${sectionTableHeader('Ad Hoc DSMB Members')}
        ${cromsTable({
          rowsPerPage: '20',
          range: '0-0 of 0',
          columns: participantColumns,
          rows: emptyParticipantRows,
          wide: true
        })}
      </div>
      <div class="detail-subsection">
        ${sectionTableHeader('Study Team Members')}
        ${cromsTable({
          rowsPerPage: '20',
          range: '1-4 of 4',
          columns: participantColumns,
          rows: [
            ['Leuchter, Andrew (Co-Principal Investigator)', toggleSwitch(true, 'agenda-access-toggle'), toggleSwitch(true), toggleSwitch(true), toggleSwitch(true), toggleSwitch(true)],
            ['Study_Team, Negin_Grantee (Lead Research Coordinator)', toggleSwitch(true), toggleSwitch(false), toggleSwitch(false), toggleSwitch(true), toggleSwitch(false)],
            ['Zimmerman, Sheryl (Grant Contact PI)', toggleSwitch(true), toggleSwitch(false), toggleSwitch(false), toggleSwitch(true), toggleSwitch(false)],
            ['Zimmerman, Sheryl (Study PI)', toggleSwitch(true), toggleSwitch(false), toggleSwitch(false), toggleSwitch(true), toggleSwitch(false)]
          ],
          wide: true
        })}
      </div>
      <div class="detail-subsection">
        ${sectionTableHeader('NIA Staff')}
        ${cromsTable({
          rowsPerPage: '20',
          range: '1-20 of 35',
          columns: participantColumns,
          rows: [
            ['Ogunbiyi, Abby (Executive Secretary Lead)', toggleSwitch(true), toggleSwitch(true), toggleSwitch(true), toggleSwitch(true), toggleSwitch(true)]
          ],
          wide: true
        })}
      </div>
    `;
  }

  function renderMeetingNotificationsPanel() {
    return `
      <div class="detail-subsection">
        ${sectionTableHeader('Meeting Notifications')}
        ${cromsTable({
          rowsPerPage: '10',
          range: '1-4 of 4',
          columns: ['Subject', 'To', 'Date Sent', 'Actions'],
          rows: [
            ['Training DSMB Virtual Meeting Notice', 'reviewer-a@example.org; reviewer-b@example.org', '07/10/2026 02:06 PM ET', '<button type="button" class="icon-action">⇩</button>'],
            ['DSMB Meeting Materials Now Available in CROMS', 'member.group@example.org', '07/10/2026 12:39 PM ET', '<button type="button" class="icon-action">⇩</button>'],
            ['DSMB Meeting Materials Now Available in CROMS', 'chair.example@example.org', '07/10/2026 12:33 PM ET', '<button type="button" class="icon-action">⇩</button>'],
            ['DSMB Meeting Materials Now Available in CROMS', 'program.official@example.org', '07/10/2026 12:21 PM ET', '<button type="button" class="icon-action">⇩</button>']
          ]
        })}
      </div>
      <div class="form-actions nav-actions">
        <button type="button" class="secondary-action">Previous</button>
      </div>
    `;
  }

  function renderAttendanceModal() {
    const sim = state.simulation;
    const firstMode = sim.attendanceModeSelected ? 'Remote' : '';

    return `
      <section class="modal-screen embedded-modal">
        <div class="modal-window wide">
          <div class="modal-header">
            <h2>Capture Attendance for Agenda Item</h2>
            <span aria-hidden="true">X</span>
          </div>
          <div class="attendance-list">
            <div class="attendance-heading">
              <strong>Participants</strong>
              <strong>Attendance Mode</strong>
            </div>
            ${attendanceRow('Dr. Chair A', selectField('attendance-mode', 'Attendance Mode', firstMode, 'Select Attendance Mode', ['Remote', 'In Person', 'Absent'], true))}
            ${attendanceRow('Dr. Reviewer B', staticSelect('Remote'))}
            ${attendanceRow('Dr. Reviewer C', staticSelect('Absent'))}
            ${attendanceRow('Dr. Reviewer D', staticSelect('Remote'))}
            ${attendanceRow('Dr. Study PI A', staticSelect('Remote'))}
            ${attendanceRow('Study Coordinator A', staticSelect('Absent'))}
          </div>
          <div class="modal-actions">
            <button type="button" class="secondary-action">Cancel</button>
            <button type="button" class="primary-action" data-target="attendance-save">Save Attendance</button>
          </div>
        </div>
      </section>
    `;
  }

  function attendanceRow(name, controlHtml) {
    return `
      <div class="attendance-row">
        <span class="person-icon" aria-hidden="true">●</span>
        <span>${escapeHtml(name)}</span>
        <div>${controlHtml}</div>
      </div>
    `;
  }

  function staticSelect(value) {
    return `
      <div class="static-select">
        <span>${escapeHtml(value)}</span>
        <span aria-hidden="true">⌄</span>
      </div>
    `;
  }

  function toggleSwitch(on, targetId = '') {
    const target = targetId ? ` data-target="${escapeHtml(targetId)}"` : '';
    return `<button type="button" class="toggle-switch ${on ? 'on' : ''}"${target} aria-label="${on ? 'Agenda item access allowed' : 'Agenda item access denied'}"><span></span></button>`;
  }

  function renderAgendaModal() {
    const sim = state.simulation;

    return modal('Add Agenda Item', `
      <p class="entity-required-note">Fields with asterisks (*) are required</p>
      <div class="agenda-modal-form">
        <div class="agenda-form-row" data-target="agenda-date-time">
          <label class="meeting-date-control ${sim.agendaDateTimeEntered ? 'has-entered' : ''}">
            <span>Date/Time*</span>
            ${sim.agendaDateTimeEntered ? '<div><strong>07/31/2026</strong><b></b><strong>12:00 PM</strong><b></b></div>' : ''}
            <div><strong>MM/DD/YYYY</strong><b>▣</b><strong>--:-- --</strong><b>◷</b></div>
          </label>
          <label class="agenda-title-control">
            <span>Agenda Title*</span>
            <input type="text" value="${sim.agendaDateTimeEntered ? 'Safety Review' : ''}" readonly>
          </label>
        </div>
        <label class="meeting-details-control">
          <span>Description</span>
          <textarea readonly></textarea>
        </label>
        <div class="agenda-single-control">
          ${selectField('agenda-study', 'Agenda Type*', sim.agendaStudySelected ? 'Safety Review' : '', 'Select Agenda Type', [
            'Safety Review',
            'Administrative',
            'Protocol Review',
            'Other'
          ])}
        </div>
        <div class="agenda-form-row">
          ${selectField('agenda-type', 'Session Type', sim.agendaTypeSelected ? 'Open' : '', 'Select Session Type', [
            'Open',
            'Closed',
            'Executive',
            'Administrative'
          ])}
          ${selectField('agenda-discussion', 'Discussion Type', sim.agendaDiscussionSelected ? 'Discussion' : '', 'Select Discussion Type', [
            'Discussion',
            'Information',
            'Decision'
          ])}
        </div>
      </div>
      <div class="modal-actions entity-modal-actions">
        <button type="button" class="btn-secondary entity-cancel">Cancel</button>
        <button type="button" class="primary-action" data-target="agenda-save">Save</button>
      </div>
    `, true);
  }

  function renderEmailModal() {
    const sim = state.simulation;
    const isIsmso = isTrainingVariant('ismso-written-review') || state.activeTrainingId === 'written-review-meeting-executive-secretary' || sim.isIsmso;

    return modal(isIsmso ? 'Draft Written Review Email' : 'Draft Email', `
      <div class="draft-email-form">
        <button type="button" class="draft-recipient-panel" data-target="email-recipients">
          ${['To', 'Cc', 'Bcc'].map((label, index) => `
            <span class="draft-recipient-row">
              <span class="draft-recipient-search">
                <small>${label}</small>
                <strong>⌕ Search or Enter Email</strong>
                <b>+</b>
              </span>
              <span class="draft-recipient-chips">
                ${index === 0 ? '<em>DSMB Member Group</em><em>NIA Staff Group</em><em>Study Team Group</em>' : index === 1 ? '<em>Support Group</em>' : ''}
              </span>
            </span>
          `).join('')}
        </button>
        <div class="draft-subject">
          <span>Subject</span>
          <strong>${isIsmso ? 'Written Review Materials Notification' : 'Virtual Meeting Notification'}</strong>
        </div>
        <div class="draft-message-editor">
          <div class="draft-editor-toolbar">B&nbsp;&nbsp; I&nbsp;&nbsp; S&nbsp;&nbsp; U&nbsp;&nbsp; | &nbsp;Align&nbsp;&nbsp; List&nbsp;&nbsp; Normal&nbsp;&nbsp; A&nbsp;&nbsp; Link</div>
          ${textAreaControl('email-body', sim.emailBodyReviewed, 'Message reviewed and ready.', 'Enter or revise the meeting message body')}
        </div>
      </div>
      <div class="modal-actions entity-modal-actions">
        <button type="button" class="btn-secondary entity-cancel">Cancel</button>
        <button type="button" class="primary-action" data-target="save-draft">Save Draft</button>
        <button type="button" class="primary-action" data-target="preview-email">⌕&nbsp; Preview</button>
        ${(sim.emailPreviewed || isIsmso) ? '<button type="button" class="primary-action" data-target="publish-email">Publish</button>' : ''}
      </div>
    `, true);
  }

  function renderDocuments() {
    return renderDetails(false, 'documents');
  }

  function renderDocumentModal() {
    const sim = state.simulation;
    const approvalWorkflowTraining = state.activeTrainingId === 'initiate-document-approval-executive-secretary';
    const selectedCategory = approvalWorkflowTraining ? 'Clarification Memo' : 'Charter';
    const uploadedName = approvalWorkflowTraining ? 'Doc11.docx' : 'Safety Review Charter.pdf';

    return modal('Add Document', `
      <div class="document-modal-form">
        <p class="required-note">Fields with asterisks (*) are required</p>
        <div class="document-file-panel">
          <button type="button" class="document-file-picker" data-target="document-upload">
            <span>${sim.documentUploaded ? escapeHtml(uploadedName) : 'Choose File *'}</span>
            <strong>Browse...</strong>
          </button>
          <label class="unblinded-note">
            <span class="checkbox checked" aria-hidden="true"></span>
            <span>This document contains unblinded data. Meeting and a Closed Agenda session is required to upload the document.</span>
          </label>
        </div>
        <div class="document-field-panel">
          ${selectField('document-category', 'Document Category *', sim.documentCategorySelected ? selectedCategory : '', 'Select Document Category', [
            'Select Document Category',
            'Action Item Logs/Tracker',
            'Adverse Event (AE) Form',
            'Adverse Event (AE) MedDRA Coding Files',
            'Agenda - Closed Session',
            'Agenda - Executive Session',
            'Agenda - Open Session',
            'Case Report Forms (CRFs)',
            'Charter',
            'Charter Amendments',
            'Clarification Memo',
            'Closed Session DSMB Report',
            'Conflict of Interest Forms (COIs)',
            'Curriculum Vitae (CV)',
            'Meeting Summary and Recommendations'
          ])}
          <div class="field-box readonly document-status-field">
            <span>Document Status *</span>
            <strong>Draft</strong>
            <em aria-hidden="true">⌄</em>
          </div>
          <div class="document-empty-panel"></div>
          <div class="document-empty-panel"></div>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="secondary-action"><span aria-hidden="true">■</span> Cancel</button>
        <button type="button" class="primary-action" data-target="document-save"><span aria-hidden="true">▣</span> Add</button>
      </div>
    `, true);
  }

  function renderWorkflowDialog() {
    return modal('Initiate Document Review Workflow', `
      <button type="button" class="workflow-summary" data-target="workflow-summary">
        <span class="circle-icon good">OK</span>
        <span>
          <strong>Workflow precheck passed</strong>
          <small>Document is checked in, prerequisites are present, and review can proceed.</small>
        </span>
      </button>
      <div class="modal-actions">
        <button type="button" class="primary-action" data-target="workflow-confirm">Confirm</button>
      </div>
    `);
  }

  function renderDocumentApproval() {
    const documentDetails = cromsTable({
      rowsPerPage: '10',
      range: '1-1 of 1',
      columns: ['Document', 'Document Category'],
      rows: [[
        documentMenu('agenda doc 01.docx'),
        'Clarification Memo'
      ]]
    });
    const reviewHistory = cromsTable({
      rowsPerPage: '10',
      range: '1-3 of 3',
      columns: ['Reviewer', 'Role', 'Review Status', 'Review Comments', 'Review Date / Time (ET)'],
      rows: [
        ['Processor, System', '', 'Approved', '', '08/06/2026 08:00 AM ET'],
        ['Potter, Harry', 'NIA Board Member', 'Approved', '', '07/29/2026 11:40 AM ET'],
        ['ESLead, CRSS', 'DSMB ES Lead', 'Initiated', '', '07/29/2026 09:25 AM ET']
      ]
    });

    return modal('Document Approval', `
      <div class="document-approval-review" data-target="document-approval-summary">
        <h3>Document Details</h3>
        ${documentDetails}
        <h3>Review History</h3>
        ${reviewHistory}
      </div>
    `, true);
  }

  function renderValidationError() {
    return modal('Workflow Validation', `
      <button type="button" class="validation-message" data-target="validation-message">
        <span class="circle-icon warn">!</span>
        <span>Cannot initiate review until the meeting has at least one agenda item.</span>
      </button>
      <div class="modal-actions">
        <button type="button" class="primary-action" data-target="fix-prereq">Add Missing Agenda</button>
      </div>
    `);
  }

  function renderCoiPanel() {
    return renderDetails(false, 'coi');
  }

  function renderCoiModal() {
    const sim = state.simulation;

    return modal('Report COI', `
      ${lookupField('coi-member', 'Member', 'Reviewer A', sim.coiMemberSelected ? 'Dr. Reviewer A selected' : '', [
        'Dr. Reviewer A - DSMB Member',
        'Dr. Chair A - DSMB Chair',
        'Dr. Ad Hoc Reviewer A - Ad Hoc Reviewer'
      ])}
      <button type="button" class="context-card" data-target="coi-context">
        <strong>Context</strong>
        <span>Training DSMB Board 001 · TRAIN-STUDY-001</span>
        <small>${sim.coiContextReviewed ? 'Reviewed' : 'Click to review before creating COI'}</small>
      </button>
      <div class="modal-actions">
        <button type="button" class="primary-action" data-target="coi-create">Create COI</button>
      </div>
    `);
  }

  function renderCoiConfirmation() {
    return `
      <section class="modal-screen">
        <div class="modal-window wide confirmation-dialog">
          <div class="modal-header">
            <h2>Confirmation</h2>
            <span class="modal-close" aria-hidden="true">X</span>
          </div>
          <p class="confirmation-message">The selected user(s) will be notified to complete the COI Form. Click Yes to continue or click No to cancel.</p>
          <div class="confirmation-actions">
            <button type="button" class="primary-action" data-target="coi-confirm-yes" onclick="window.completeCoiConfirmationTraining(event)">Yes</button>
            <button type="button" class="text-action confirmation-cancel" data-target="coi-panel">No</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderCoiForm() {
    const sim = state.simulation;
    const statusHtml = `<button type="button" class="status-pill ${sim.coiSubmitted ? 'good' : sim.coiSaved ? 'info' : 'neutral'}" data-target="coi-status">${sim.coiSubmitted ? 'Submitted' : sim.coiSaved ? 'Draft Saved' : 'In Progress'}</button>`;

    return `
      <section>
        ${detailsHeader('Conflict of Interest Form - Dr. Reviewer A', [
          ['Study Number', 'TRAIN-STUDY-001'],
          ['Study Title', 'Training Study Alpha'],
          ['Grant Number', 'TRAIN-GRANT-001-01'],
          ['Status', statusHtml]
        ], 'Protocol Information', '', true)}
        <div class="below-sub-header coi-form-body">
          <button type="button" class="coi-info-alert" data-target="coi-form-header">
            <span class="info-dot" aria-hidden="true">i</span>
            <span>${sim.coiHeaderReviewed ? 'Protocol information reviewed. Continue to the conflict sections below.' : 'Review protocol information below, then scroll down to declare potential conflicts and submit the COI form.'}</span>
          </button>
          ${coiDisclosureIntro()}
          ${coiSection('Professional/Personal', '5 of 5', true, `
            <p class="section-help">This section applies to you and close household relationships within the past 3 years unless a different timeframe is noted.</p>
            <div class="coi-question-table">
              <div class="coi-question-head">
                <span>No</span>
                <span>Conflict Types</span>
                <span>Description</span>
                <span>Potential Conflict?</span>
              </div>
              ${coiQuestionRow('1', 'Director, advisor, or decision-maker to organization involved', 'Serving as an officer, member, owner, trustee, director, expert advisor, consultant, or other decision-maker of an organization with a direct role or stake in the study under review.', 'coi-question-1', sim.coiQuestionAnswered)}
              ${coiQuestionRow('2', 'Active collaborator or co-author with PI or key personnel', 'An active collaboration with the principal investigator or key personnel for the study under review.', '', false)}
              ${coiQuestionRow('3', 'Professional relationship', 'A direct supervisory relationship with key study personnel or another relationship that could affect independence.', '', false)}
              ${coiQuestionRow('4', 'Close personal relationship', 'A close personal or outside relationship with study personnel or sponsor representatives.', '', false)}
              ${coiQuestionRow('5', 'Related litigation', 'Involvement in litigation related to the interventions, products, or competing products being reviewed.', '', false)}
            </div>
            ${sim.coiQuestionAnswered ? textAreaControl('coi-question-detail', sim.coiDetailEntered, 'Disclosure detail entered for reviewer evaluation.', 'Enter explanatory detail') : ''}
          `)}
          ${coiSection('Proprietary', '3 of 3', false, '')}
          ${coiSection('Financial', '3 of 3', false, '')}
          ${coiSection('Other', '1 of 1', false, `
            <p class="section-help">If there is anything additional you want to provide, enter it in the textbox below (Optional)</p>
          `)}
          <div class="coi-form-actions">
            <button type="button" class="secondary-action" data-target="coi-save">Save</button>
            <button type="button" class="primary-action" data-target="coi-submit">Submit</button>
          </div>
        </div>
      </section>
    `;
  }

  function coiDisclosureIntro() {
    return `
      <section class="coi-protocol-card">
        <div class="coi-inline-heading">
          <span class="coi-badge">COI</span>
          <h4>COI Disclosures</h4>
          <span class="green-badge">No Conflicts Reported</span>
        </div>
        <ul>
          <li>Transparency and objectivity are essential in scientific research. Any relationships that could appear to influence objectivity should be disclosed.</li>
          <li>DSMB, ISM, and SO participants should not have direct involvement in the conduct of the study.</li>
          <li><strong>Provide details for all real or perceived conflicts as defined below within the past 3 years, unless a different timeframe is noted.</strong></li>
        </ul>
      </section>
    `;
  }

  function coiSection(title, completed, expanded, body) {
    return `
      <section class="coi-section ${expanded ? 'open' : 'closed'}">
        <div class="coi-section-header">
          <h4>${escapeHtml(title)}</h4>
          <div class="coi-progress">
            <span>100% Completed <em>(${escapeHtml(completed)})</em></span>
            <span class="coi-progress-bar"></span>
          </div>
          <span class="accordion-chevron" aria-hidden="true">${expanded ? '⌄' : '⌃'}</span>
        </div>
        ${expanded ? `<div class="coi-section-body">${body}</div>` : ''}
      </section>
    `;
  }

  function coiQuestionRow(number, type, description, targetId, selected) {
    const radioGroup = targetId
      ? coiRadioGroup(targetId, selected)
      : '<span class="radio-static">○ Yes&nbsp;&nbsp;● No&nbsp;&nbsp;○ Not Specified</span>';

    return `
      <div class="coi-question-row">
        <span>${escapeHtml(number)}</span>
        <strong>${escapeHtml(type)}</strong>
        <span>${escapeHtml(description)}</span>
        <span>${radioGroup}</span>
      </div>
    `;
  }

  function coiRadioGroup(targetId, selected) {
    return `
      <span class="radio-row compact">
        ${radioOption(targetId, 'Yes', selected)}
        ${radioOption(targetId, 'No', selected)}
        <button type="button" class="fake-radio">Not Specified</button>
      </span>
    `;
  }

  function renderEsignature() {
    return modal('E-Signature', `
      <div class="workflow-summary">
        <span class="circle-icon">ID</span>
        <span>
          <strong>Confirm COI submission</strong>
          <small>Signing records the attestation and submits the COI for review.</small>
        </span>
      </div>
      <div class="modal-actions">
        <button type="button" class="primary-action" data-target="esign-confirm">Confirm Signature</button>
      </div>
    `);
  }

  function renderCoiDashboard() {
    const sim = state.simulation;
    const modeClass = sim.coiDashboardFiltered ? ' filtered' : '';

    return `
      <section class="coi-dashboard-screen">
        <div class="coi-dashboard-heading">
          <div>
            <h3>COI Forms <span>18 single COI Forms</span></h3>
          </div>
          <button type="button" class="view-ism-action">
            <span aria-hidden="true">☷</span>
            <span>View ISM/SO(s)</span>
          </button>
        </div>
        <div class="coi-dashboard-toolbar${modeClass}">
          <div class="main-controls">
            <label class="croms-search-control">
              <span class="search-icon" aria-hidden="true">⌕</span>
              <span>Search</span>
            </label>
            <button type="button" class="btn-secondary filter-button">
              <span aria-hidden="true">▾</span>
              <span>Filter</span>
            </button>
            <button type="button" class="columns-button">
              <span aria-hidden="true">▣</span>
              <span>Columns</span>
              <span aria-hidden="true">⌄</span>
            </button>
            <div class="coi-dashboard-tabs">
              <button type="button" class="${sim.coiDashboardFiltered ? 'active' : ''}" data-target="coi-filter-my-task">My Tasks</button>
              <button type="button" class="${sim.coiDashboardFiltered ? '' : 'active'}">All</button>
            </div>
          </div>
          <div class="coi-dashboard-actions">
            <button type="button" class="btn-secondary package-action">
              <span>View Packages</span>
              <span aria-hidden="true">▣</span>
            </button>
            <button type="button" class="primary-action small">Member Approval Package Dashboard</button>
            <button type="button" class="primary-action small">DSMB List</button>
          </div>
        </div>
        <div class="list-table-container coi-forms-table shadow-1 bg-white rounded">
          <div class="table-wrap">
            <table class="table list-table">
              <thead>
                <tr>
                  <th>Member Name</th>
                  <th>COI Type</th>
                  <th>DSMB Name</th>
                  <th>Study PI</th>
                  <th>PO</th>
                  <th>Study Number</th>
                  <th>COI Status</th>
                  <th>COI Status Date / Time (ET) ↓</th>
                  <th>COI Review Outcome</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><button type="button" class="link-button" data-target="coi-dashboard-row">Kellogg, Dean L</button></td>
                  <td>Annual</td>
                  <td><button type="button" class="link-button">Czaja (CREATE; P01 AG073090)</button></td>
                  <td>Czaja, Sara</td>
                  <td>Trevino, Melissa</td>
                  <td>DBSR-10733</td>
                  <td>Pending Member Submission</td>
                  <td>05/21/2026 01:57 PM ET</td>
                  <td></td>
                </tr>
                <tr>
                  <td><button type="button" class="link-button">Kellogg, Dean L</button></td>
                  <td>Annual</td>
                  <td><button type="button" class="link-button">V1.35 29th April - Annual COI gw</button></td>
                  <td>Harvey, Allison G</td>
                  <td>Rice, Elise</td>
                  <td>DBSR-11200</td>
                  <td>Pending Member Submission</td>
                  <td>05/05/2026 08:00 AM ET</td>
                  <td></td>
                </tr>
                <tr>
                  <td><button type="button" class="link-button">Kellogg, Dean L</button></td>
                  <td>Annual</td>
                  <td><button type="button" class="link-button">DSMB for Release V1.35 UAT (DN-10080) - Member Appr...</button></td>
                  <td>Caggiano, Anthony</td>
                  <td>Ryan, Laurie M</td>
                  <td>DN-10080</td>
                  <td>Pending Member Submission</td>
                  <td>05/02/2026 08:00 AM ET</td>
                  <td></td>
                </tr>
                <tr>
                  <td><button type="button" class="link-button">Kellogg, Dean L</button></td>
                  <td>Annual</td>
                  <td><button type="button" class="link-button">Pomara (ABD Study; R01 AG070821)</button></td>
                  <td>Pomara, Nunzio</td>
                  <td>Sutterer, Matthew</td>
                  <td>DN-10399</td>
                  <td>Pending Member Submission</td>
                  <td>05/02/2026 08:00 AM ET</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function renderCoiReview() {
    const sim = state.simulation;

    return `
      <section>
        ${screenHeader('COI Review', 'Reviewer workspace for a submitted COI.', [
          ['COI', 'COI-1042'],
          ['Member', 'Dr. Reviewer A'],
          ['Outcome', sim.coiOutcomeSelected ? 'Approved' : 'Pending']
        ])}
        <button type="button" class="context-card" data-target="coi-review-responses">
          <strong>Response Summary</strong>
          <span>${sim.coiResponsesReviewed ? 'Responses reviewed' : 'Click to review submitted responses and documents'}</span>
        </button>
        ${selectField('coi-review-outcome', 'Review Outcome', sim.coiOutcomeSelected ? 'Approved' : '', 'Select Outcome', [
          'Approved',
          'Request Clarification',
          'Management Plan Required',
          'Not Approved'
        ], true)}
        ${textAreaControl('coi-review-comments', sim.coiReviewComments, 'Reviewer comments entered.', 'Enter review comments')}
        <div class="form-actions">
          <button type="button" class="primary-action" data-target="coi-review-submit">Submit Review</button>
        </div>
      </section>
    `;
  }

  function renderMemberDashboard() {
    const sim = state.simulation;

    return `
      <section>
        ${screenHeader('Member Approval Packages', 'Eligibility review queue for member approval packages.', [
          ['Mode', sim.memberDashboardFiltered ? 'My Tasks' : 'All'],
          ['Under Review', '5'],
          ['Updates Requested', '1']
        ], '<button type="button" class="primary-action" data-target="member-filter-my-task">My Tasks</button>')}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Package Version</th>
                <th>DSMB</th>
                <th>Status</th>
                <th>Updated</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><button type="button" class="link-button" data-target="member-package-row">Package Version 3</button></td>
                <td>Training DSMB Board 001</td>
                <td><span class="status-pill warn">Under Review</span></td>
                <td>05/05/2026 10:12 AM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderMemberPackage() {
    const sim = state.simulation;
    const outcomeSelected = sim.memberOutcomeSelected;
    const commentsEntered = sim.memberComments;

    return `
      <section class="member-package-screen">
        ${screenHeader('COI Package', 'Eligibility recommendation for DSMB/ISM/SO participation.', [
          ['DSMB Name', 'Training DSMB Board 001'],
          ['Study Number', 'TRAIN-STUDY-001'],
          ['PO', 'Dr. Program Officer A'],
          ['Package Status', sim.memberSubmitted ? 'Submitted' : 'Under Review']
        ])}
        <section class="package-accordion closed">
          <div class="package-accordion-header">
            <h4>Package History</h4>
            <span aria-hidden="true">⌃</span>
          </div>
        </section>
        <section class="package-accordion open">
          <div class="package-accordion-header">
            <h4>Package Details</h4>
            <span aria-hidden="true">⌄</span>
          </div>
          <div class="package-details-body">
            <label class="package-summary-field">
              <span>Summary Information</span>
              <textarea readonly>Summary Information</textarea>
              <small>0/64576 CHARS LEFT 500</small>
            </label>
            <h5>Members Submitted as Part of the Package</h5>
            <div class="member-review-block">
              <h6>Member(s) pending for review *</h6>
              ${memberApprovalReviewTable(outcomeSelected, commentsEntered)}
            </div>
            <div class="member-review-block">
              <h6>Member(s) completed review</h6>
              ${memberApprovalCompletedTable()}
            </div>
            <div class="member-review-block">
              <h6>Additional Attachments</h6>
              ${memberApprovalAttachmentsTable()}
            </div>
            ${memberPackageReviewComments(commentsEntered)}
            ${memberPackagePoComments()}
            <button type="button" class="confirm-row" data-target="member-confirm">
              <span class="checkbox ${sim.memberConfirmed ? 'checked' : ''}"></span>
              <span>I confirm this eligibility recommendation.</span>
            </button>
            <div class="form-actions member-package-actions">
              <button type="button" class="primary-action cros-action-button">
                <span aria-hidden="true">←</span>
                <span>Request Updates</span>
              </button>
              <button type="button" class="primary-action cros-action-button" data-target="member-submit">
                <span class="button-check-icon" aria-hidden="true">✓</span>
                <span>COI Review Complete</span>
              </button>
            </div>
          </div>
        </section>
      </section>
    `;
  }

  function memberApprovalReviewTable(outcomeSelected, commentsEntered) {
    return `
      <div class="member-review-table-wrap">
        <table class="member-review-table">
          <thead>
            <tr>
              <th>Member Name ↑</th>
              <th>Study Number</th>
              <th>COI Form</th>
              <th>COI Reported</th>
              <th>Additional Document(s)</th>
              <th>COI Review Outcome</th>
              <th>Review Comments</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kellogg, Dean L</td>
              <td>TRAIN-STUDY-001</td>
              <td><button type="button" class="link-button">COI Form</button></td>
              <td>0</td>
              <td><button type="button" class="link-button">CV - 06/12/2026 09:45 AM ET</button></td>
              <td>${memberOutcomeControl(outcomeSelected)}</td>
              <td><span class="member-row-comment-placeholder">${commentsEntered ? 'Consultant-only eligibility recommended due to disclosed relationship.' : 'Enter Review Comments'}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function memberOutcomeControl(selected) {
    const options = [
      'Please Select an Outcome',
      'Eligible to serve as DSMB/ISM/SO Member',
      'Eligible to serve as a consultant to provide expert opinion, but is not eligible to serve as a DSMB/ISM/SO member (Can review material but cannot vote)',
      'Not eligible to serve as DSMB/ISM/SO Member at this time due to an actual or perceived conflict of interest',
      'Decision Pending'
    ];

    return `
      <div class="member-outcome-control ${isCurrentTarget('member-outcome') && !selected ? 'open' : ''}">
        <button type="button" class="member-outcome-button" data-target="member-outcome">
          <span>${selected ? 'Eligible to serve as a consultant to provide expert opinion, but is not eligible to serve as a DSMB/ISM/SO member (Can review material but cannot vote)' : 'Please Select an Outcome'}</span>
          <span aria-hidden="true">⌄</span>
        </button>
        ${isCurrentTarget('member-outcome') && !selected ? optionMenu('member-outcome', options, richControls['member-outcome'].answer) : ''}
      </div>
    `;
  }

  function memberApprovalCompletedTable() {
    return `
      <div class="member-review-table-wrap muted">
        <table class="member-review-table">
          <thead>
            <tr>
              <th>Member Name ↑</th>
              <th>Study Number</th>
              <th>COI Form</th>
              <th>COI Reported</th>
              <th>Review Comments</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colspan="5">No completed reviews for this package.</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function memberApprovalAttachmentsTable() {
    return `
      <div class="member-review-table-wrap muted">
        <table class="member-review-table">
          <thead>
            <tr>
              <th>Attachment ↑</th>
              <th>Study Number</th>
              <th>Member Name</th>
              <th>Document Category</th>
              <th>Level</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><button type="button" class="link-button">CV - 06/12/2026 09:45 AM ET</button></td>
              <td>TRAIN-STUDY-001</td>
              <td>Kellogg, Dean L</td>
              <td>CV</td>
              <td>Member</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function memberPackageReviewComments(commentsEntered) {
    return `
      <label class="member-package-comments ${isCurrentTarget('member-comments') && !commentsEntered ? 'active' : ''}" data-target="member-comments">
        <span>Review Comments *</span>
        <textarea data-text-target="member-comments" ${commentsEntered ? 'readonly' : ''} placeholder="Enter Review Comments">${commentsEntered ? 'Consultant-only eligibility recommended due to disclosed relationship.' : state.formValues['member-comments'] || ''}</textarea>
        <small>${commentsEntered ? '78' : '0'}/64576 CHARS LEFT 500</small>
      </label>
    `;
  }

  function memberPackagePoComments() {
    return `
      <label class="member-package-comments readonly">
        <span>PO Comments</span>
        <textarea readonly></textarea>
        <small>0/64576 CHARS LEFT 200</small>
      </label>
    `;
  }

  function renderCompletion() {
    const training = activeTraining();

    if (training.id === 'report-coi' || training.id === 'initiate-coi-executive-secretary') {
      return `
        <section class="completion-card microtraining-complete">
          <div class="completion-icon">OK</div>
        </section>
      `;
    }

    return `
      <section class="completion-card">
        ${training.id === 'member-approval' ? '' : '<div class="completion-icon">OK</div>'}
        <h2>${escapeHtml(training.title)} complete</h2>
        <p>${escapeHtml(training.summary)}</p>
        <div class="completion-actions">
          <button type="button" class="primary-action" data-start-training-id="${escapeHtml(training.id)}">Restart this training</button>
        </div>
      </section>
    `;
  }

  function renderCoachmark(step) {
    if (!state.active || !step) {
      removeTargetSpotlight();
      elements.backdrop.hidden = true;
      elements.coachmark.hidden = true;
      elements.coachmark.innerHTML = '';
      clearCoachmarkDockSpacing();
      return;
    }

    elements.backdrop.hidden = false;
    elements.coachmark.hidden = false;
    elements.coachmark.innerHTML = `
      <div class="coachmark-kicker">Step ${state.stepIndex + 1} of ${activeTraining().steps.length}</div>
      <h2>${escapeHtml(step.title)}</h2>
      <p>${escapeHtml(step.body)}</p>
      <div class="coachmark-action">
        <span>Next action</span>
        <strong>${escapeHtml(actionPrompt(step))}</strong>
      </div>
      <div class="coachmark-success">
        <span class="success-dot" aria-hidden="true"></span>
        <span>${escapeHtml(step.successState)}</span>
      </div>
      <div class="coachmark-controls">
        <button type="button" class="secondary-action small" data-tour-back ${state.stepIndex === 0 ? 'disabled' : ''}>Back</button>
        <button type="button" class="secondary-action small" data-tour-skip>Skip</button>
      </div>
    `;

    measureCoachmarkSoon();
  }

  function measureCoachmarkSoon() {
    window.setTimeout(measureCoachmark, 0);
  }

  function measureCoachmark() {
    removeTargetSpotlight();

    if (!state.active || elements.coachmark.hidden) {
      clearCoachmarkDockSpacing();
      return;
    }

    document.querySelectorAll('.active-target').forEach(target => {
      target.classList.remove('active-target', 'active-click-target', 'live-text-target');
      target.removeAttribute('data-action-cue');
    });

    const step = currentStep();
    const control = richControls[step.targetId];
    const inputField = control && ['text', 'textarea'].includes(control.kind)
      ? document.querySelector(`[data-text-target="${step.targetId}"]`)
      : null;
    const inputTarget = inputField ? inputField.closest('label') || inputField : null;
    const optionTarget = control && ['select', 'lookup', 'radio'].includes(control.kind)
      ? document.querySelector(`[data-target="${step.targetId}"][data-control-option]`)
      : null;
    const target = inputTarget || optionTarget || document.querySelector(`[data-target="${step.targetId}"]`);

    if (step.screen === 'completion') {
      placeCoachmarkByMenu();
      return;
    }

    if (!target) {
      placeCoachmarkByMenu();
      return;
    }

    const visualTarget = preferCompactClickableTarget(target);

    visualTarget.classList.add('active-target');

    if (control && ['text', 'textarea'].includes(control.kind)) {
      visualTarget.classList.add('live-text-target');
    }

    if (step.expectedAction && /^(click|select|enter|add|type)\b/i.test(step.expectedAction)) {
      visualTarget.classList.add('active-click-target');
      visualTarget.setAttribute('data-action-cue', actionCue(step.expectedAction));
    }

    visualTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });

    window.setTimeout(() => {
      createTargetSpotlight(visualTarget, step, target);
      placeCoachmarkByMenu();
    }, 0);
  }

  function preferCompactClickableTarget(target) {
    if (!target) {
      return target;
    }

    if (target.classList.contains('detail-accordion')) {
      return target.querySelector('.detail-accordion-header') || target;
    }

    if (target.matches('[data-target="coi-row"]')) {
      return target;
    }

    if (target.matches('tr, td, th, .table-row, .list-row')) {
      const clickable = target.querySelector('button[data-target], a[data-target], .link-button[data-target]');
      if (clickable) {
        return clickable;
      }
    }

    return target;
  }

  function removeTargetSpotlight() {
    document.querySelectorAll('.target-spotlight').forEach(spotlight => spotlight.remove());
    document.querySelectorAll('.live-text-dimmer, .live-text-cue').forEach(element => element.remove());
    document.body.classList.remove('live-text-mode');
  }

  function createTargetSpotlight(target, step, actionTarget = target) {
    const rect = target.getBoundingClientRect();
    const control = richControls[step.targetId];
    const isTextEntry = control && ['text', 'textarea'].includes(control.kind);

    if (isTextEntry) {
      createLiveTextSpotlight(rect);
      return;
    }

    if (!rect.width || !rect.height) {
      return;
    }

    const spotlight = document.createElement('div');
    const clone = target.cloneNode(true);

    spotlight.className = 'target-spotlight';
    if (step.targetId === 'meeting-information-panels') {
      spotlight.classList.add('meeting-panels-spotlight');
    }
    if (step.targetId === 'coi-row') {
      spotlight.classList.add('table-link-spotlight');
    }
    spotlight.style.left = `${rect.left}px`;
    spotlight.style.top = `${rect.top}px`;
    spotlight.style.width = `${rect.width}px`;
    spotlight.style.height = `${rect.height}px`;

    clone.classList.remove('active-target', 'active-click-target');
    clone.removeAttribute('data-target');
    clone.removeAttribute('data-action-cue');
    clone.removeAttribute('id');
    clone.setAttribute('aria-hidden', 'true');
    clone.removeAttribute('data-text-target');
    clone.querySelectorAll('[data-target], [data-text-target], [data-action-cue], [id]').forEach(element => {
      element.removeAttribute('data-target');
      element.removeAttribute('data-text-target');
      element.removeAttribute('data-action-cue');
      element.removeAttribute('id');
    });

    clone.querySelectorAll('*').forEach(element => {
      element.style.color = '#2f5486';
      element.style.opacity = '1';
    });
    clone.style.color = '#2f5486';

    spotlight.appendChild(clone);

    if (step.targetId !== 'coi-confirm-yes') {
      spotlight.classList.add('is-click-forwarder');
      spotlight.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();

        if (state.active && currentStep()?.targetId === step.targetId) {
          applyAction(step.targetId);
          advanceStep();
        } else {
          actionTarget.click();
        }
      });
    }

    if (step.expectedAction) {
      const cue = document.createElement('span');
      cue.className = 'target-spotlight-cue';
      cue.textContent = actionCue(step.expectedAction);
      spotlight.appendChild(cue);
    }

    document.body.appendChild(spotlight);
  }

  function createLiveTextSpotlight(rect) {
    const gap = 9;
    const left = Math.max(0, rect.left - gap);
    const top = Math.max(0, rect.top - gap);
    const right = Math.min(window.innerWidth, rect.right + gap);
    const bottom = Math.min(window.innerHeight, rect.bottom + gap);
    const panes = [
      { left: 0, top: 0, width: window.innerWidth, height: top },
      { left: 0, top, width: left, height: Math.max(0, bottom - top) },
      { left: right, top, width: Math.max(0, window.innerWidth - right), height: Math.max(0, bottom - top) },
      { left: 0, top: bottom, width: window.innerWidth, height: Math.max(0, window.innerHeight - bottom) }
    ];

    document.body.classList.add('live-text-mode');

    panes.forEach(bounds => {
      const pane = document.createElement('div');
      pane.className = 'live-text-dimmer';
      pane.style.left = `${bounds.left}px`;
      pane.style.top = `${bounds.top}px`;
      pane.style.width = `${bounds.width}px`;
      pane.style.height = `${bounds.height}px`;
      document.body.appendChild(pane);
    });

    const cue = document.createElement('span');
    cue.className = 'live-text-cue';
    cue.textContent = 'CLICK HERE';
    cue.style.left = `${left}px`;
    cue.style.top = `${Math.max(0, top - 28)}px`;
    document.body.appendChild(cue);
  }

  function placeCoachmarkByMenu() {
    const panel = document.querySelector('.trainer-panel');
    const panelRect = panel ? panel.getBoundingClientRect() : null;
    const edgeGap = 16;
    const bottomGap = 18;
    const panelLeft = panelRect ? panelRect.left + edgeGap : edgeGap;
    const panelRight = panelRect ? panelRect.right - edgeGap : window.innerWidth - edgeGap;
    const width = Math.min(620, panelRight - panelLeft, window.innerWidth - edgeGap * 2);
    const left = Math.max(edgeGap, Math.min(panelLeft, window.innerWidth - width - edgeGap));
    const maxHeight = Math.max(180, Math.min(320, window.innerHeight - edgeGap * 2));
    const height = Math.min(elements.coachmark.offsetHeight || 250, maxHeight);
    const top = Math.max(edgeGap, window.innerHeight - height - bottomGap);

    elements.coachmark.style.width = `${width}px`;
    elements.coachmark.style.maxHeight = `${maxHeight}px`;
    elements.coachmark.style.top = `${top}px`;
    elements.coachmark.style.left = `${left}px`;
    reserveCoachmarkDockSpacing(height + bottomGap + edgeGap);
  }

  function reserveCoachmarkDockSpacing(space) {
    const content = document.querySelector('.inner-container-sim');

    if (!content) {
      return;
    }

    content.style.paddingBottom = `${Math.ceil(space)}px`;
  }

  function clearCoachmarkDockSpacing() {
    const content = document.querySelector('.inner-container-sim');

    if (content) {
      content.style.paddingBottom = '';
    }
  }

  function screenHeader(title, description, meta, actions = '', metaContainsHtml = false) {
    return `
      <div class="screen-header">
        <div class="upper d-flex">
          <div>
            <h3>${escapeHtml(title)}</h3>
            <p class="screen-description">${escapeHtml(description)}</p>
          </div>
          ${actions ? `<div class="screen-actions">${actions}</div>` : ''}
        </div>
        <ul class="h-list bullets">
            ${meta.map(([label, value]) => `
              <li><span>${escapeHtml(label)}</span>${metaContainsHtml ? value : escapeHtml(value)}</li>
            `).join('')}
        </ul>
      </div>
    `;
  }

  function actionCue(expectedAction) {
    const action = expectedAction.toLowerCase();

    if (/^(enter|add|type)\b/.test(action)) {
      return 'Enter here';
    }

    return action.startsWith('select') ? 'Select here' : 'Click here';
  }

  function detailsHeader(title, meta, selectedSection, actions = '', metaContainsHtml = false) {
    return `
      <div class="screen-header details-page-header">
        <div class="upper d-flex">
          <div>
            <h3>${escapeHtml(title)}</h3>
          </div>
          <div class="screen-actions">
            ${actions}
            <button type="button" class="section-jump-control">
              <span>${escapeHtml(selectedSection || 'Go To Section')}</span>
              <span class="double-caret" aria-hidden="true">⌄</span>
            </button>
            <button type="button" class="kebab-large" aria-label="More actions">⋮</button>
          </div>
        </div>
        <ul class="h-list bullets">
          ${meta.map(([label, value]) => `
            <li><span>${escapeHtml(label)}</span>${metaContainsHtml ? value : escapeHtml(value)}</li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  function detailAccordion(title, count, targetId, expanded, body) {
    const target = targetId ? ` data-target="${escapeHtml(targetId)}"` : '';
    const stateClass = expanded ? 'open' : 'closed';
    const icon = expanded ? '⌄' : '⌃';

    const countText = count === '' || count === null || typeof count === 'undefined'
      ? ''
      : ` (${escapeHtml(count)})`;

    return `
      <section class="detail-accordion ${stateClass}"${expanded ? '' : target}>
        <div class="detail-accordion-header"${expanded && targetId ? target : ''}>
          <h6>${escapeHtml(title)}${countText}</h6>
          <span class="accordion-chevron" aria-hidden="true">${icon}</span>
        </div>
        ${expanded ? `<div class="detail-accordion-body">${body}</div>` : ''}
      </section>
    `;
  }

  function sectionLabel(section) {
    const labels = {
      meetings: 'Meetings',
      members: 'Key Stakeholders',
      studies: 'Studies',
      documents: 'Documents',
      coi: 'Conflict of Interest',
      'member-approval': 'Member Approval'
    };

    return labels[section] || 'Go To Section';
  }

  function sectionTableHeader(title, actions = '') {
    return `
      <div class="section-table-header">
        <h4>${escapeHtml(title)} <span class="history-icon" aria-hidden="true">↻</span></h4>
        ${actions ? `<div class="section-table-actions">${actions}</div>` : ''}
      </div>
    `;
  }

  function cromsTable({ columns, rows, rowsPerPage = '10', range = '1-1 of 1', extras = '', emptyColumns = 1, wide = false }) {
    return `
      <div class="croms-data-table ${wide ? 'wide-table' : ''}">
        <div class="croms-table-toolbar">
          <div class="main-controls">
            <label class="filter-text-control">
              <input type="text" value="" placeholder="Filter Text" readonly>
            </label>
            <button type="button" class="search-button"><span aria-hidden="true">⌕</span> Search</button>
            ${extras}
          </div>
          ${tablePagination(rowsPerPage, range)}
        </div>
        <div class="table-wrap">
          <table class="table list-table">
            <thead>
              <tr>${columns.map((column, index) => `<th>${escapeHtml(column)}${index === 0 ? ' <span aria-hidden="true">↑</span>' : ''}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.length
                ? rows.map(row => {
                    const cells = Array.isArray(row) ? row : row.cells;
                    const target = !Array.isArray(row) && row.targetId ? ` data-target="${escapeHtml(row.targetId)}"` : '';
                    const targetClass = !Array.isArray(row) && row.targetId ? ' class="targetable-row"' : '';
                    return `<tr${target}${targetClass}>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`;
                  }).join('')
                : `<tr><td colspan="${escapeHtml(emptyColumns)}" class="no-results">There are no results</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function tablePagination(rowsPerPage, range) {
    return `
      <div class="table-pagination">
        <span>Rows Per Page: <strong>${escapeHtml(rowsPerPage)}</strong> <span aria-hidden="true">⌄</span></span>
        <strong>${escapeHtml(range)}</strong>
        <button type="button" aria-label="Previous page">‹</button>
        <button type="button" aria-label="Next page">›</button>
      </div>
    `;
  }

  function kebabButton() {
    return '<button type="button" class="row-kebab" aria-label="Row actions">⋮</button>';
  }

  function dashboardTile(src, alt) {
    return `
      <div class="tile">
        <span title="${escapeHtml(alt)}">
          <img src="${escapeHtml(src)}" width="201" height="200" alt="${escapeHtml(alt)}">
        </span>
      </div>
    `;
  }

  function dashboardTextTile(label, icon) {
    return `
      <div class="tile">
        <span class="sim-dashboard-tile ${escapeHtml(icon)}" title="${escapeHtml(label)}">
          <strong>${escapeHtml(label)}</strong>
          <span aria-hidden="true"></span>
        </span>
      </div>
    `;
  }

  function moduleTile(initials, title, description) {
    return `
      <article class="module-tile">
        <span class="tile-icon">${escapeHtml(initials)}</span>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(description)}</span>
      </article>
    `;
  }

  function panelButton(targetId, title, count) {
    const target = targetId ? ` data-target="${escapeHtml(targetId)}"` : '';

    return `
      <section class="collapse-section closed"${target}>
        <div class="collapse-header">
          <h6>
            <span>${escapeHtml(title)} (${escapeHtml(count)})</span>
            <button type="button" class="collapse-toggle" aria-label="${escapeHtml(title)}">+</button>
          </h6>
        </div>
      </section>
    `;
  }

  function modal(title, content, wide = false) {
    return `
      <section class="modal-screen">
        <div class="modal-window ${wide ? 'wide' : ''}">
          <div class="modal-header">
            <h2>${escapeHtml(title)}</h2>
            <span aria-hidden="true">X</span>
          </div>
          ${content}
        </div>
      </section>
    `;
  }

  function fieldButton(targetId, label, value) {
    return `
      <button type="button" class="field-box" data-target="${escapeHtml(targetId)}">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </button>
    `;
  }

  function textField(targetId, label, completed, completedValue, placeholder = '') {
    const control = richControls[targetId] || {};
    const active = isCurrentTarget(targetId) && !completed;
    const typedValue = state.formValues[targetId] || '';

    if (active) {
      return `
        <label class="field-box text-entry" data-target="${escapeHtml(targetId)}">
          <span>${escapeHtml(label)}</span>
          <input
            class="croms-input"
            data-text-target="${escapeHtml(targetId)}"
            type="text"
            autocomplete="off"
            value="${escapeHtml(typedValue)}"
            placeholder="${escapeHtml(placeholder || control.value || 'Enter text')}"
          >
        </label>
      `;
    }

    return `
      <div class="field-box">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(completed ? state.formValues[targetId] || completedValue : placeholder || control.value || 'Enter text')}</strong>
      </div>
    `;
  }

  function textAreaControl(targetId, completed, completedValue, placeholder = 'Enter comments') {
    const control = richControls[targetId] || {};
    const active = isCurrentTarget(targetId) && !completed;
    const typedValue = state.formValues[targetId] || '';
    const maxLength = 6000;
    const charsLeft = Math.max(0, maxLength - typedValue.length);

    if (active) {
      return `
        <label class="comment-box text-entry" data-target="${escapeHtml(targetId)}">
          <span>Free text</span>
          <textarea
            class="croms-textarea"
            data-text-target="${escapeHtml(targetId)}"
            placeholder="${escapeHtml(placeholder || control.value || 'Enter comments')}"
          >${escapeHtml(typedValue)}</textarea>
          <small class="char-counter">CHARACTERS LEFT: ${escapeHtml(charsLeft)}</small>
        </label>
      `;
    }

    return `
      <div class="comment-box">
        <span>${escapeHtml(completed ? state.formValues[targetId] || completedValue : placeholder)}</span>
        <small class="char-counter">CHARACTERS LEFT: ${escapeHtml(maxLength)}</small>
      </div>
    `;
  }

  function selectField(targetId, label, selectedValue, placeholder, options, wide = false) {
    const control = richControls[targetId] || {};
    const active = isCurrentTarget(targetId) && !selectedValue;
    const className = `control-stack ${wide ? 'wide' : ''} ${active ? 'open' : ''}`;
    const answer = targetId === 'document-category' && state.activeTrainingId === 'initiate-document-approval-executive-secretary'
      ? 'Clarification Memo'
      : control.answer;

    return `
      <div class="${className}">
        <button type="button" class="field-box select-control" data-control-shell="${escapeHtml(targetId)}" aria-expanded="${active ? 'true' : 'false'}">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(selectedValue || placeholder)}</strong>
          <span class="select-caret" aria-hidden="true">⌄</span>
        </button>
        ${active ? optionMenu(targetId, options, answer) : ''}
      </div>
    `;
  }

  function lookupField(targetId, label, query, selectedValue, options, wide = true) {
    const control = richControls[targetId] || {};
    const active = isCurrentTarget(targetId) && !selectedValue;
    const className = `lookup-control ${wide ? 'wide' : ''} ${active ? 'open' : ''}`;

    return `
      <div class="${className}">
        <label class="lookup-input">
          <span>${escapeHtml(label)}</span>
          <input type="text" value="${escapeHtml(selectedValue || (active ? query : ''))}" placeholder="${escapeHtml(query)}" readonly>
        </label>
        ${active ? optionMenu(targetId, options, control.answer) : ''}
      </div>
    `;
  }

  function searchInput(targetId, completed, completedValue, placeholder) {
    const active = isCurrentTarget(targetId) && !completed;

    if (active) {
      return `
        <label class="croms-search-control active-search" data-target="${escapeHtml(targetId)}">
          <input
            data-text-target="${escapeHtml(targetId)}"
            type="text"
            autocomplete="off"
            value="${escapeHtml(state.formValues[targetId] || '')}"
            placeholder="${escapeHtml(placeholder)}"
          >
        </label>
      `;
    }

    return `
      <div class="croms-search-control">
        <span>${escapeHtml(completed ? completedValue : placeholder)}</span>
      </div>
    `;
  }

  function optionMenu(targetId, options, answer) {
    return `
      <div class="control-menu" role="listbox">
        ${options.map(option => {
          const isAnswer = option === answer;
          const attrs = isAnswer
            ? ` data-target="${escapeHtml(targetId)}" data-control-option="${escapeHtml(option)}"`
            : ` data-control-option-decoy="${escapeHtml(option)}"`;

          return `
            <button type="button" class="control-option ${isAnswer ? 'correct-option' : ''}"${attrs}>
              <span>${escapeHtml(option)}</span>
              ${isAnswer ? '<strong>select</strong>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function radioOption(targetId, label, selected) {
    const control = richControls[targetId] || {};
    const isAnswer = label === control.answer;
    const attrs = isAnswer && isCurrentTarget(targetId) && !selected
      ? ` data-target="${escapeHtml(targetId)}" data-control-option="${escapeHtml(label)}"`
      : '';

    return `
      <button type="button" class="fake-radio ${selected && isAnswer ? 'selected' : ''}"${attrs}>
        ${escapeHtml(label)}
      </button>
    `;
  }

  function readOnlyField(label, value) {
    return `
      <div class="field-box readonly">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `;
  }

  function statusClass(status) {
    if (status === 'Published' || status === 'Completed') {
      return 'good';
    }

    if (status === 'In Progress') {
      return 'info';
    }

    return 'neutral';
  }

  function isCurrentTarget(targetId) {
    return state.active && currentStep()?.targetId === targetId;
  }

  function isProgramOfficerFindTraining() {
    return state.activeTrainingId === 'find-entity-program-officer';
  }

  function isDsmbMemberFindTraining() {
    const training = activeTraining();
    return training?.role === 'DSMB Member'
      && training.steps?.[0]?.screen === 'dashboard'
      && training.steps?.[0]?.targetId === 'nav-safety';
  }

  function isStudyTeamMemberFindTraining() {
    return state.activeTrainingId === 'find-entity-study-team-member';
  }

  function textEntryComplete(control, value) {
    const normalized = normalizeText(value);

    if (!normalized) {
      return false;
    }

    if (control.exact) {
      return normalized === normalizeText(control.value);
    }

    return normalized.length >= (control.minLength || 1);
  }

  function actionPrompt(step) {
    const control = richControls[step.targetId];

    if (!control) {
      return step.expectedAction;
    }

    if (control.kind === 'text' && control.exact) {
      return `Type "${control.value}"`;
    }

    if (control.kind === 'textarea') {
      return `Enter free text (${control.minLength || 1}+ characters)`;
    }

    if (['select', 'lookup', 'radio'].includes(control.kind)) {
      return `Select "${control.answer}"`;
    }

    return step.expectedAction;
  }

  function normalizeText(value) {
    return String(value || '')
      .trim()
      .replace(/\s+/g, ' ')
      .toLowerCase();
  }

  function screenLabel(screen) {
    const labels = {
      dashboard: 'Dashboard',
      'dsmb-list': 'DSMB List',
      'ismso-list': 'ISM/SO List',
      details: 'DSMB Details',
      'ismso-details': 'ISM/SO Details',
      'entity-modal': 'Add Safety Monitoring Entity',
      'study-modal': 'Add Study',
      'member-modal': 'Add Member',
      'adhoc-modal': 'Add Ad Hoc Member',
      'meeting-modal': 'Add Meeting',
      'meeting-details': 'Meeting Details',
      'agenda-modal': 'Add Agenda Item',
      'email-modal': 'Draft Email',
      documents: 'Documents',
      'document-modal': 'Add Document',
      'workflow-dialog': 'Workflow Confirmation',
      'document-approval': 'Document Approval Review',
      'validation-error': 'Workflow Validation',
      'coi-panel': 'Conflict of Interest',
      'coi-modal': 'Report COI',
      'coi-form': 'COI Form',
      esignature: 'E-Signature',
      'coi-dashboard': 'COI Dashboard',
      'coi-review': 'COI Review',
      'member-dashboard': 'Member Approval Dashboard',
      'member-package': 'Member Approval Package'
    };

    return labels[screen] || screen;
  }

  function moduleInitials(title) {
    return title
      .split(/[\s/]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0].toUpperCase())
      .join('');
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
