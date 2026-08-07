window.DSMB_TRAININGS = [
  {
    id: 'find-entity-dsmb-member',
    title: 'Find a DSMB or ISM/SO - DSMB Member',
    group: 'Orientation',
    role: 'DSMB Member',
    route: '/dsmb/dsmb-list',
    duration: '4 steps',
    summary: 'Locate the DSMB workspace from the member home view.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'dashboard',
        title: 'Open DSMB/ISM/SO',
        body: 'DSMB Members use the DSMB/ISM/SO tile from their streamlined home page.',
        expectedAction: 'Click Safety Monitoring Oversight',
        successState: 'DSMB list opens'
      },
      {
        targetId: 'list-search',
        screen: 'dsmb-list',
        title: 'Search the list',
        body: 'Use list search or filters to narrow the oversight entity table.',
        expectedAction: 'Click Search',
        successState: 'List is filtered'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Open the DSMB record',
        body: 'The entity name link opens the operational workspace.',
        expectedAction: 'Click Training DSMB Board 001',
        successState: 'DSMB Details opens'
      },
      {
        targetId: 'details-panels',
        screen: 'details',
        title: 'Review the workspace map',
        body: 'The workspace panels show the meeting, study, document, and COI areas a DSMB Member may need to review.',
        expectedAction: 'Click the panel map',
        successState: 'Workspace orientation is complete'
      }
    ]
  },
  {
    id: 'find-entity-program-officer',
    title: 'Find a DSMB or ISM/SO - Program Officer',
    group: 'Orientation',
    role: 'Program Officer',
    route: '/dsmb/dsmb-list',
    duration: '4 steps',
    summary: 'Locate an assigned DSMB from the Program Officer home and list views.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'dashboard',
        title: 'Open DSMB/ISM/SO',
        body: 'Program Officers see My Dashboard, Grant Manager, Study Manager, Analytics & Visualization, and DSMB/ISM/SO tiles on the home page.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'Program Officer DSMB list opens'
      },
      {
        targetId: 'list-search',
        screen: 'dsmb-list',
        title: 'Search assigned oversight records',
        body: 'Use the Program Officer list search to find a DSMB by board name, study number, grant number, or chair.',
        expectedAction: 'Click Search',
        successState: 'Assigned list is filtered'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Open the DSMB record',
        body: 'Open the assigned DSMB record from the Program Officer list view.',
        expectedAction: 'Click Training DSMB Board 001',
        successState: 'DSMB Details opens'
      },
      {
        targetId: 'details-panels',
        screen: 'details',
        title: 'Review the oversight workspace',
        body: 'Program Officers can use the workspace panels to review meetings, members, studies, documents, COI, and member approvals.',
        expectedAction: 'Click the panel map',
        successState: 'Workspace orientation is complete'
      }
    ]
  },
  {
    id: 'find-entity-study-team-member',
    title: 'Find a DSMB or ISM/SO - Study Team Member',
    group: 'Orientation',
    role: 'Study Team Member',
    route: '/dsmb/dsmb-list',
    duration: '4 steps',
    summary: 'Locate DSMB and ISM/SO oversight records from the Study Team Member home view.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'dashboard',
        title: 'Open DSMB/ISM/SO',
        body: 'Study Team Members use the DSMB/ISM/SO tile from a study-focused home page.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'Study Team Member DSMB list opens'
      },
      {
        targetId: 'list-search',
        screen: 'dsmb-list',
        title: 'Search study oversight records',
        body: 'Use list search to find DSMB records by study number, grant number, DSMB name, or chair.',
        expectedAction: 'Click Search',
        successState: 'Study oversight list is filtered'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Open the DSMB record',
        body: 'Open the DSMB record connected to the study so the oversight workspace can be reviewed.',
        expectedAction: 'Click Training DSMB Board 001',
        successState: 'DSMB Details opens'
      },
      {
        targetId: 'details-panels',
        screen: 'details',
        title: 'Review the study-facing workspace map',
        body: 'Study Team Members can use the workspace panels to orient to meetings, associated studies, documents, and COI context.',
        expectedAction: 'Click the panel map',
        successState: 'Workspace orientation is complete'
      }
    ]
  },
  {
    id: 'create-entity',
    title: 'Create Safety Monitoring Entity',
    group: 'Setup',
    role: 'DSMB Manager',
    route: '/dsmb/dsmb-list',
    duration: '7 steps',
    summary: 'Create a DSMB shell and associate the first study.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'dashboard',
        title: 'Open DSMB/ISM/SO',
        body: 'Create oversight entities from the Safety Monitoring Oversight area.',
        expectedAction: 'Click Safety Monitoring Oversight',
        successState: 'DSMB list opens'
      },
      {
        targetId: 'add-entity',
        screen: 'dsmb-list',
        title: 'Start a new entity',
        body: 'The Add action opens the Safety Monitoring Oversight Entity modal.',
        expectedAction: 'Click Add',
        successState: 'Entity modal opens'
      },
      {
        targetId: 'entity-type',
        screen: 'entity-modal',
        title: 'Choose the entity type',
        body: 'The type drives labels, role lists, and downstream workflow names.',
        expectedAction: 'Select DSMB',
        successState: 'DSMB type is selected'
      },
      {
        targetId: 'entity-name',
        screen: 'entity-modal',
        title: 'Name the entity',
        body: 'Use a recognizable oversight entity name that users can find in the list.',
        expectedAction: 'Click the Name field',
        successState: 'Name is entered'
      },
      {
        targetId: 'entity-study',
        screen: 'entity-modal',
        title: 'Associate the first study',
        body: 'Attach the first monitored study during creation.',
        expectedAction: 'Click TRAIN-STUDY-001',
        successState: 'Study is selected'
      },
      {
        targetId: 'entity-save',
        screen: 'entity-modal',
        title: 'Save the entity',
        body: 'Saving creates the DSMB workspace and returns the user to the list.',
        expectedAction: 'Click Save',
        successState: 'New DSMB row appears'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Open the new workspace',
        body: 'Use the DSMB name link to begin adding operational details.',
        expectedAction: 'Click Training DSMB Board 001',
        successState: 'DSMB Details opens'
      }
    ]
  },
  {
    id: 'add-study',
    title: 'Add a Study Association',
    group: 'Setup',
    role: 'DSMB Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '7 steps',
    summary: 'Attach an additional study to a DSMB or ISM/SO.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Use the DSMB List to open the oversight entity before adding a study association.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details opens'
      },
      {
        targetId: 'studies-panel',
        screen: 'details',
        title: 'Use the search bar to locate the DSMB name',
        body: 'Open the Studies panel after locating the DSMB record.',
        expectedAction: 'Click Studies',
        successState: 'Studies panel expands'
      },
      {
        targetId: 'add-study',
        screen: 'details',
        title: 'Add a study',
        body: 'Start the study association workflow from the Studies panel.',
        expectedAction: 'Click Add Study',
        successState: 'Study modal opens'
      },
      {
        targetId: 'study-search',
        screen: 'study-modal',
        title: 'Find the study',
        body: 'Search by study number, title, grant number, or project title.',
        expectedAction: 'Click TRAIN-STUDY-002',
        successState: 'Study is selected'
      },
      {
        targetId: 'study-save',
        screen: 'study-modal',
        title: 'Save association',
        body: 'The selected study is added to the oversight entity.',
        expectedAction: 'Click Save Study',
        successState: 'Study count increases'
      },
      {
        targetId: 'studies-row-new',
        screen: 'details',
        title: 'Verify the study row',
        body: 'Confirm that the new study is visible before moving on.',
        expectedAction: 'Click the new study row',
        successState: 'Study association training complete'
      }
    ]
  },
  {
    id: 'add-member',
    title: 'Add a DSMB Member',
    group: 'Members',
    role: 'DSMB Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '8 steps',
    summary: 'Select a DSMB, assign a person, and save the DSMB member role.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Search for or select the DSMB record before adding a member.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'members-panel',
        screen: 'details',
        title: 'Open Members',
        body: 'Member and stakeholder data is managed from Key Stakeholders/Members.',
        expectedAction: 'Click Key Stakeholders/Members',
        successState: 'Members panel expands'
      },
      {
        targetId: 'add-member',
        screen: 'details',
        title: 'Add a member',
        body: 'Use Add Member to assign a person and role.',
        expectedAction: 'Click Add Member',
        successState: 'Member modal opens'
      },
      {
        targetId: 'member-person',
        screen: 'member-modal',
        title: 'Select the person',
        body: 'Search and select the correct master contact record.',
        expectedAction: 'Click Dr. Reviewer A',
        successState: 'Person is selected'
      },
      {
        targetId: 'member-role',
        screen: 'member-modal',
        title: 'Choose the role',
        body: 'Role controls how the person appears in DSMB and meeting workflows.',
        expectedAction: 'Select DSMB Member',
        successState: 'Role is selected'
      },
      {
        targetId: 'member-save',
        screen: 'member-modal',
        title: 'Save the member',
        body: 'Saving places the person in the DSMB Members table.',
        expectedAction: 'Click Save',
        successState: 'Member appears in the table'
      },
      {
        targetId: 'member-row-new',
        screen: 'details',
        title: 'Verify member placement',
        body: 'Confirm the member appears in the expected table with the expected role.',
        expectedAction: 'Click Dr. Reviewer A row',
        successState: 'Member training complete'
      }
    ]
  },
  {
    id: 'add-adhoc-member',
    title: 'Add an Ad Hoc Member',
    group: 'Members',
    role: 'DSMB Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '8 steps',
    summary: 'Select a DSMB, add an ad hoc member, and associate them with a study.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Search for or select the DSMB record before adding an ad hoc member.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'members-panel',
        screen: 'details',
        title: 'Open Members',
        body: 'Ad hoc members are managed separately from regular DSMB members.',
        expectedAction: 'Click Key Stakeholders/Members',
        successState: 'Members panel expands'
      },
      {
        targetId: 'add-member',
        screen: 'details',
        title: 'Add ad hoc member',
        body: 'Use the top Add Member action to add the person, then complete the ad hoc member details.',
        expectedAction: 'Click Add Member',
        successState: 'Ad hoc modal opens'
      },
      {
        targetId: 'adhoc-person',
        screen: 'adhoc-modal',
        title: 'Search for the member',
        body: 'Search for the person by name before assigning the role.',
        expectedAction: 'Click Dr. Ad Hoc Reviewer A',
        successState: 'Person is selected'
      },
      {
        targetId: 'adhoc-role',
        screen: 'adhoc-modal',
        title: 'Select ad hoc role',
        body: 'Use the role dropdown to identify the person as an ad hoc DSMB member.',
        expectedAction: 'Select Ad Hoc DSMB Member',
        successState: 'Ad hoc role is selected'
      },
      {
        targetId: 'adhoc-save',
        screen: 'adhoc-modal',
        title: 'Add ad hoc member',
        body: 'The member appears in the ad hoc section after save.',
        expectedAction: 'Click Add',
        successState: 'Ad hoc member appears'
      },
      {
        targetId: 'adhoc-row-new',
        screen: 'details',
        title: 'Verify ad hoc row',
        body: 'Confirm the ad hoc member and study association.',
        expectedAction: 'Click Dr. Ad Hoc Reviewer A row',
        successState: 'Ad hoc member training complete'
      }
    ]
  },
  {
    id: 'create-meeting',
    title: 'Create a Meeting',
    group: 'Meetings',
    role: 'DSMB Meeting Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '9 steps',
    summary: 'Select a DSMB, create the meeting shell, and confirm Draft status.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Search for or select the DSMB record before creating a meeting.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'meetings-panel',
        screen: 'details',
        title: 'Open Meetings',
        body: 'Meetings begin from the DSMB or ISM/SO details workspace.',
        expectedAction: 'Click Meetings',
        successState: 'Meetings panel expands'
      },
      {
        targetId: 'add-meeting',
        screen: 'details',
        title: 'Add meeting',
        body: 'Create the meeting shell before adding agenda items, invitees, documents, and notifications.',
        expectedAction: 'Click Add Meeting',
        successState: 'Meeting modal opens'
      },
      {
        targetId: 'meeting-type',
        screen: 'meeting-modal',
        title: 'Choose meeting type',
        body: 'Meeting type helps frame the meeting purpose.',
        expectedAction: 'Select Safety Review',
        successState: 'Meeting type is selected'
      },
      {
        targetId: 'meeting-conduct',
        screen: 'meeting-modal',
        title: 'Choose conduct mode',
        body: 'Conduct mode controls fields and status behavior.',
        expectedAction: 'Click Virtual',
        successState: 'Virtual conduct is selected'
      },
      {
        targetId: 'meeting-save',
        screen: 'meeting-modal',
        title: 'Save draft meeting',
        body: 'New meetings start in Draft status. Saving returns you to the DSMB Details meeting list.',
        expectedAction: 'Click Save',
        successState: 'Meetings list opens'
      },
      {
        targetId: 'new-meeting-link',
        screen: 'details',
        title: 'Open the new meeting',
        body: 'Return to the Meetings section and select the newly created meeting to view its details.',
        expectedAction: 'Click 06/18/2026 10:00 AM - 12:00 PM ET',
        successState: 'Meeting Details opens'
      },
      {
        targetId: 'meeting-status',
        screen: 'meeting-details',
        title: 'Confirm Draft status',
        body: 'Draft status means the meeting can still be edited and prepared.',
        expectedAction: 'Click Draft status',
        successState: 'Meeting creation training complete'
      }
    ]
  },
  {
    id: 'build-agenda',
    title: 'Build a Meeting Agenda',
    group: 'Meetings',
    role: 'DSMB Meeting Manager',
    route: '/dsmb/:dsmbId/dsmb-details/:meetingId/meeting-details',
    duration: '8 steps',
    summary: 'Select a meeting and add an agenda item.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Open the DSMB record before selecting the meeting.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'meeting-title',
        screen: 'details',
        title: 'Select meeting',
        body: 'Open the meeting so all meeting-specific panels are available.',
        expectedAction: 'Click the hyperlinked meeting date and time',
        successState: 'Meeting Details page opens'
      },
      {
        targetId: 'agenda-panel',
        screen: 'meeting-details',
        title: 'Open Agenda',
        body: 'Agenda content is required for most meeting publication paths.',
        expectedAction: 'Click Agenda panel',
        successState: 'Agenda panel expands'
      },
      {
        targetId: 'add-agenda',
        screen: 'meeting-details',
        title: 'Add agenda item',
        body: 'Agenda items capture session type, study, order, and timing.',
        expectedAction: 'Click Add Agenda Item',
        successState: 'Agenda modal opens'
      },
      {
        targetId: 'agenda-type',
        screen: 'agenda-modal',
        title: 'Choose session type',
        body: 'Open, Closed, and Study Specific sessions can drive different materials.',
        expectedAction: 'Select Open',
        successState: 'Session type is selected'
      },
      {
        targetId: 'agenda-study',
        screen: 'agenda-modal',
        title: 'Choose agenda type',
        body: 'Agenda type identifies the purpose of the agenda item.',
        expectedAction: 'Select Safety Review',
        successState: 'Agenda type is selected'
      },
      {
        targetId: 'agenda-save',
        screen: 'agenda-modal',
        title: 'Save agenda item',
        body: 'The agenda item appears in the meeting agenda table.',
        expectedAction: 'Click Save',
        successState: 'Meeting agenda training complete'
      }
    ]
  },
  {
    id: 'publish-meeting',
    title: 'Publish Meeting Notification',
    group: 'Meetings',
    role: 'DSMB Meeting Manager',
    route: '/dsmb/:dsmbId/dsmb-details/:meetingId/meeting-details',
    duration: '10 steps',
    summary: 'Return to DSMB Details, select a meeting from the meeting list, add dial-in details, preview, and publish.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Return to DSMB Details',
        body: 'Open the DSMB record first so the learner can see the complete list of meetings for this DSMB.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'meeting-title',
        screen: 'details',
        title: 'Select the meeting from the list',
        body: 'Review all meetings in this DSMB, then open the meeting from the Meetings panel.',
        expectedAction: 'Click the hyperlinked meeting date and time',
        successState: 'Meeting Details page opens'
      },
      {
        targetId: 'draft-email',
        screen: 'meeting-details',
        title: 'Draft meeting email',
        body: 'Meeting publication starts by reviewing the notification.',
        expectedAction: 'Click Draft Email',
        successState: 'Email modal opens'
      },
      {
        targetId: 'email-recipients',
        screen: 'email-modal',
        title: 'Review recipients',
        body: 'Check To, Cc, and Bcc before sending.',
        expectedAction: 'Click Recipients',
        successState: 'Recipients are reviewed'
      },
      {
        targetId: 'email-body',
        screen: 'email-modal',
        title: 'Add teams dial in information to body of email',
        body: 'Add or confirm the Teams dial-in details in the meeting email body.',
        expectedAction: 'Add dial in meeting information to the body of the email',
        successState: 'Draft reviewed'
      },
      {
        targetId: 'save-draft',
        screen: 'email-modal',
        title: 'Save draft',
        body: 'Saving creates or updates the draft email.',
        expectedAction: 'Click Save Draft',
        successState: 'Draft is saved'
      },
      {
        targetId: 'preview-email',
        screen: 'email-modal',
        title: 'Preview notification',
        body: 'Preview gives one more checkpoint before publishing.',
        expectedAction: 'Click Preview',
        successState: 'Preview is opened'
      },
      {
        targetId: 'publish-email',
        screen: 'email-modal',
        title: 'Publish meeting',
        body: 'Publishing sends or queues notifications and moves the meeting to Published.',
        expectedAction: 'Click Publish',
        successState: 'Meeting status changes to Published'
      },
      {
        targetId: 'meeting-status',
        screen: 'meeting-details',
        title: 'Verify Published status',
        body: 'Published status unlocks later meeting actions like start, revise, or cancel.',
        expectedAction: 'Click Published status',
        successState: 'Publication training complete'
      }
    ]
  },
  {
    id: 'run-meeting',
    title: 'Start and End a Meeting',
    group: 'Meetings',
    role: 'DSMB Meeting Manager',
    route: '/dsmb/:dsmbId/dsmb-details/:meetingId/meeting-details',
    duration: '7 steps',
    summary: 'Move a meeting through execution and review participants.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Use the DSMB List to open the oversight entity and access its meeting.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details opens'
      },
      {
        targetId: 'start-meeting',
        screen: 'meeting-details',
        title: 'Start the meeting',
        body: 'A Published meeting can be moved to In Progress.',
        expectedAction: 'Click Start Meeting',
        successState: 'Meeting status changes to In Progress'
      },
      {
        targetId: 'conduct-panel',
        screen: 'meeting-details',
        title: 'Open Conduct',
        body: 'Conduct fields are reviewed while the meeting is active.',
        expectedAction: 'Click Conduct',
        successState: 'Conduct panel opens'
      },
      {
        targetId: 'participants-panel',
        screen: 'meeting-details',
        title: 'Open Participant panel',
        body: 'Open Participant panel to take meeting attendance and provide agenda access.',
        expectedAction: 'Click Participants',
        successState: 'Participants panel opens'
      },
      {
        targetId: 'end-meeting',
        screen: 'meeting-details',
        title: 'End the meeting',
        body: 'Ending closes the active meeting state.',
        expectedAction: 'Click End Meeting',
        successState: 'Meeting status changes to Completed'
      },
      {
        targetId: 'meeting-status',
        screen: 'meeting-details',
        title: 'Verify completion',
        body: 'The meeting should no longer be In Progress.',
        expectedAction: 'Click Completed status',
        successState: 'Meeting execution training complete'
      }
    ]
  },
  {
    id: 'upload-document',
    title: 'Upload DSMB Document',
    group: 'Documents',
    role: 'Document Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '7 steps',
    summary: 'Select a DSMB, upload a DSMB-level document, and verify the row.',
    steps: [
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Search for or select the DSMB record before adding documents.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'documents-panel',
        screen: 'details',
        title: 'Open Documents',
        body: 'Documents can be scoped to DSMB, meeting, agenda, COI, or packages.',
        expectedAction: 'Click Documents',
        successState: 'Documents panel opens'
      },
      {
        targetId: 'add-document',
        screen: 'documents',
        title: 'Add document',
        body: 'Start the upload from the document table.',
        expectedAction: 'Click Add Document',
        successState: 'Document modal opens'
      },
      {
        targetId: 'document-category',
        screen: 'document-modal',
        title: 'Choose category',
        body: 'Category helps downstream review and display rules.',
        expectedAction: 'Select Charter',
        successState: 'Category is selected'
      },
      {
        targetId: 'document-upload',
        screen: 'document-modal',
        title: 'Attach file',
        body: 'Upload or check in the file content.',
        expectedAction: 'Click upload zone',
        successState: 'File is attached'
      },
      {
        targetId: 'document-save',
        screen: 'document-modal',
        title: 'Save document',
        body: 'The document appears in the table after save.',
        expectedAction: 'Click Add',
        successState: 'Document row appears'
      },
      {
        targetId: 'document-row-new',
        screen: 'documents',
        title: 'Verify document row',
        body: 'Confirm the new document has a version and checked-in status.',
        expectedAction: 'Click Safety Review Charter.pdf',
        successState: 'Document upload training complete'
      }
    ]
  },
  {
    id: 'document-review',
    title: 'Initiate Document Review',
    group: 'Documents',
    role: 'Workflow Initiator',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '6 steps',
    summary: 'Run workflow validation and start document review.',
    steps: [
      {
        targetId: 'documents-panel',
        screen: 'details',
        title: 'Open Documents',
        body: 'Document review is initiated from the document table.',
        expectedAction: 'Click Documents',
        successState: 'Documents panel opens'
      },
      {
        targetId: 'document-review-action',
        screen: 'documents',
        title: 'Initiate review',
        body: 'The app checks readiness before triggering the Logic App workflow.',
        expectedAction: 'Click Initiate Review',
        successState: 'Workflow precheck opens'
      },
      {
        targetId: 'workflow-summary',
        screen: 'workflow-dialog',
        title: 'Review workflow summary',
        body: 'Confirm document, workflow, user, and target review context.',
        expectedAction: 'Click the workflow summary',
        successState: 'Summary is reviewed'
      },
      {
        targetId: 'workflow-confirm',
        screen: 'workflow-dialog',
        title: 'Confirm workflow',
        body: 'Confirmation calls the shared workflow initiation path in the real system.',
        expectedAction: 'Click Confirm',
        successState: 'Workflow starts'
      },
      {
        targetId: 'document-review-status',
        screen: 'documents',
        title: 'Check review status',
        body: 'The review status should move to Initiated or Processing.',
        expectedAction: 'Click Processing status',
        successState: 'Review status is visible'
      },
      {
        targetId: 'document-next-reviewers',
        screen: 'documents',
        title: 'Identify next reviewers',
        body: 'The table helps users see who needs to act next.',
        expectedAction: 'Click Next Reviewers',
        successState: 'Document review training complete'
      }
    ]
  },
  {
    id: 'check-out-document',
    title: 'Check Out a Document',
    group: 'Documents',
    role: 'Document Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '4 steps',
    summary: 'Open the document menu and check out a checked-in document for edits.',
    steps: [
      {
        targetId: 'documents-panel',
        screen: 'details',
        title: 'Open Documents',
        body: 'Document check-out starts from the DSMB Documents panel.',
        expectedAction: 'Click Documents',
        successState: 'Documents panel opens'
      },
      {
        targetId: 'document-row-new',
        screen: 'documents',
        title: 'Open the document menu',
        body: 'Use the document button and caret menu to access document file actions.',
        expectedAction: 'Click Safety_Review_Charter.pdf',
        successState: 'Document menu is available'
      },
      {
        targetId: 'document-checkout',
        screen: 'documents',
        title: 'Check out the document',
        body: 'Check Out locks the document so updates can be made before check-in.',
        expectedAction: 'Click Check Out',
        successState: 'Document is checked out'
      },
      {
        targetId: 'document-row-new',
        screen: 'documents',
        title: 'Verify checked-out state',
        body: 'The table shows the document as checked out after the action.',
        expectedAction: 'Click Safety_Review_Charter.pdf',
        successState: 'Check-out training complete'
      }
    ]
  },
  {
    id: 'check-in-document',
    title: 'Check In a Document',
    group: 'Documents',
    role: 'Document Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '4 steps',
    summary: 'Return an edited document through the document menu check-in action.',
    steps: [
      {
        targetId: 'documents-panel',
        screen: 'details',
        title: 'Open Documents',
        body: 'The document begins this training in a checked-out state.',
        expectedAction: 'Click Documents',
        successState: 'Documents panel opens'
      },
      {
        targetId: 'document-row-new',
        screen: 'documents',
        title: 'Open the document menu',
        body: 'The checked-out document menu includes Check In and Discard Check Out.',
        expectedAction: 'Click Safety_Review_Charter.pdf',
        successState: 'Check-in menu is available'
      },
      {
        targetId: 'document-checkin',
        screen: 'documents',
        title: 'Check in the document',
        body: 'Check In returns the edited document to the shared document table.',
        expectedAction: 'Click Check In',
        successState: 'Document is checked in'
      },
      {
        targetId: 'document-row-new',
        screen: 'documents',
        title: 'Verify checked-in state',
        body: 'The table confirms the document has been checked in.',
        expectedAction: 'Click Safety_Review_Charter.pdf',
        successState: 'Check-in training complete'
      }
    ]
  },
  {
    id: 'approve-document',
    title: 'Approve Document Review',
    group: 'Documents',
    role: 'Document Approver',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '5 steps',
    summary: 'Open a DSMB, select a document, and review the document approval workflow.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'dashboard',
        title: 'Open DSMB/ISM/SO',
        body: 'Start from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Choose the DSMB record that contains the document approval workflow.',
        expectedAction: 'Click Zimmerman (Nightlight; R01 AG075010)',
        successState: 'DSMB Details opens'
      },
      {
        targetId: 'documents-panel',
        screen: 'details',
        title: 'Open Documents',
        body: 'Open the Documents panel to find the document ready for approval review.',
        expectedAction: 'Click Documents',
        successState: 'Documents panel opens'
      },
      {
        targetId: 'document-row-new',
        screen: 'documents',
        title: 'Select the document',
        body: 'Open the document menu for the clarification memo that has an approval workflow.',
        expectedAction: 'Click agenda doc 01.docx',
        successState: 'Document menu opens'
      },
      {
        targetId: 'document-review-action',
        screen: 'documents',
        title: 'Open approval workflow',
        body: 'Use the document menu to open the approval workflow and review approval history.',
        expectedAction: 'Click Approval Workflow',
        successState: 'Document approval review opens'
      },
      {
        targetId: 'document-approval-summary',
        screen: 'document-approval',
        title: 'Review approval workflow',
        body: 'The Document Approval window shows the document details and review history for the workflow.',
        expectedAction: 'Click Document Approval review history',
        successState: 'Document approval review training complete'
      }
    ]
  },
  {
    id: 'workflow-recovery',
    title: 'Workflow Validation Recovery',
    group: 'Documents',
    role: 'Workflow Initiator',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '7 steps',
    summary: 'Trigger a failed precheck, fix the prerequisite, and retry.',
    steps: [
      {
        targetId: 'document-review-action',
        screen: 'documents',
        title: 'Try review before prerequisites',
        body: 'This training intentionally starts with a document missing a prerequisite.',
        expectedAction: 'Click Initiate Review',
        successState: 'Validation message appears'
      },
      {
        targetId: 'validation-message',
        screen: 'validation-error',
        title: 'Read the validation failure',
        body: 'The failure tells the user why the workflow cannot proceed.',
        expectedAction: 'Click the message',
        successState: 'Blocker is understood'
      },
      {
        targetId: 'fix-prereq',
        screen: 'validation-error',
        title: 'Navigate to the missing item',
        body: 'The user needs to add a meeting agenda item before review can proceed.',
        expectedAction: 'Click Add Missing Agenda',
        successState: 'Meeting Details opens'
      },
      {
        targetId: 'add-agenda',
        screen: 'meeting-details',
        title: 'Add the missing agenda',
        body: 'Add the missing agenda item to clear the workflow prerequisite.',
        expectedAction: 'Click Add Agenda Item',
        successState: 'Agenda modal opens'
      },
      {
        targetId: 'agenda-save',
        screen: 'agenda-modal',
        title: 'Save the prerequisite',
        body: 'Saving the agenda item makes the workflow precheck pass.',
        expectedAction: 'Click Save Agenda Item',
        successState: 'Agenda is saved'
      },
      {
        targetId: 'workflow-confirm',
        screen: 'workflow-dialog',
        title: 'Retry and confirm',
        body: 'The workflow can now be initiated.',
        expectedAction: 'Click Confirm',
        successState: 'Workflow starts'
      },
      {
        targetId: 'document-review-status',
        screen: 'documents',
        title: 'Verify recovery',
        body: 'The status confirms the retry succeeded.',
        expectedAction: 'Click Processing status',
        successState: 'Recovery training complete'
      }
    ]
  },
  {
    id: 'report-coi',
    title: 'Report an Ad Hoc COI',
    group: 'COI',
    role: 'DSMB Manager',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '9 steps',
    summary: 'Select a DSMB, add an ad hoc DSMB member, and initiate the member approval COI notification.',
    steps: [
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Open the DSMB record before creating an ad hoc COI.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'members-panel',
        screen: 'details',
        title: 'Select Key Stakeholders',
        body: 'Open Key Stakeholders/Members to add or confirm the ad hoc member.',
        expectedAction: 'Click Key Stakeholders/Members',
        successState: 'Members panel expands'
      },
      {
        targetId: 'add-member',
        screen: 'details',
        title: 'Enter new member name and information',
        body: 'Begin adding the new person as an ad hoc DSMB member.',
        expectedAction: 'Click Add Member',
        successState: 'Ad Hoc DSMB member modal opens'
      },
      {
        targetId: 'adhoc-role',
        screen: 'adhoc-modal',
        title: 'Select ad hoc role',
        body: 'Use the Role dropdown to select the role for the new member.',
        expectedAction: 'Select Ad Hoc DSMB Member',
        successState: 'Ad Hoc DSMB Member role is selected'
      },
      {
        targetId: 'adhoc-save',
        screen: 'adhoc-modal',
        title: 'Add the ad hoc DSMB member',
        body: 'Add the ad hoc DSMB member before creating the COI.',
        expectedAction: 'Click Add',
        successState: 'Ad Hoc DSMB member appears under Ad Hoc DSMB Members panel'
      },
      {
        targetId: 'coi-panel',
        screen: 'details',
        title: 'Open COI',
        body: 'COI records are managed from the DSMB or ISM/SO details workspace.',
        expectedAction: 'Click Conflict of Interest',
        successState: 'COI panel opens'
      },
      {
        targetId: 'report-coi',
        screen: 'coi-panel',
        title: 'Open COI row actions',
        body: 'Use the row action menu for the newly added member to start the member approval COI workflow.',
        expectedAction: 'Click row actions',
        successState: 'COI action menu opens'
      },
      {
        targetId: 'coi-initiate-member-approval',
        screen: 'coi-panel',
        title: 'Initiate COI for member approval',
        body: 'Select the CROMS row action that initiates the COI form for member approval.',
        expectedAction: 'Click Initiate COI for Member Approval',
        successState: 'Confirmation opens'
      },
      {
        targetId: 'coi-confirm-yes',
        screen: 'coi-confirmation',
        title: 'Confirm COI notification',
        body: 'Confirm that the selected user should be notified to complete the COI Form.',
        expectedAction: 'Click Yes',
        successState: 'COI notification is sent'
      }
    ]
  },
  {
    id: 'submit-coi',
    title: 'Complete and Submit COI Form',
    group: 'COI',
    role: 'DSMB Member',
    route: '/dsmb/:dsmbId/dsmb-details',
    duration: '10 steps',
    summary: 'Open the DSMB, navigate to Conflict of Interest, answer dynamic questions, save, submit, and e-sign.',
    steps: [
      {
        targetId: 'entity-row',
        screen: 'dsmb-list',
        title: 'Select the DSMB',
        body: 'Start from the DSMB List and open the hyperlinked DSMB record.',
        expectedAction: 'Click the hyperlinked DSMB name',
        successState: 'DSMB Details page opens'
      },
      {
        targetId: 'coi-panel',
        screen: 'details',
        title: 'Open Conflict of Interest',
        body: 'Use the Conflict of Interest panel on the DSMB Details page to find the COI record.',
        expectedAction: 'Click Conflict of Interest',
        successState: 'Conflict of Interest panel opens'
      },
      {
        targetId: 'coi-row',
        screen: 'coi-panel',
        title: 'Open the COI form',
        body: 'Open the COI record for the DSMB member.',
        expectedAction: 'Click Dr. Reviewer A',
        successState: 'COI Form opens'
      },
      {
        targetId: 'coi-form-header',
        screen: 'coi-form',
        title: 'Review COI context',
        body: 'Confirm the form belongs to the correct member and study context.',
        expectedAction: 'Click the COI header',
        successState: 'Context is reviewed'
      },
      {
        targetId: 'coi-question-1',
        screen: 'coi-form',
        title: 'Answer required question',
        body: 'Required questions must be answered before submission.',
        expectedAction: 'Click Yes',
        successState: 'Required response is captured'
      },
      {
        targetId: 'coi-question-detail',
        screen: 'coi-form',
        title: 'Add explanatory detail',
        body: 'Some responses reveal follow-up fields.',
        expectedAction: 'Click explanation field',
        successState: 'Explanation is entered'
      },
      {
        targetId: 'coi-save',
        screen: 'coi-form',
        title: 'Save draft',
        body: 'Saving preserves progress before final submission.',
        expectedAction: 'Click Save',
        successState: 'Draft is saved'
      },
      {
        targetId: 'coi-submit',
        screen: 'coi-form',
        title: 'Submit COI',
        body: 'Submit runs validation and moves the user to e-signature.',
        expectedAction: 'Click Submit',
        successState: 'E-Signature opens'
      },
      {
        targetId: 'esign-confirm',
        screen: 'esignature',
        title: 'Complete e-signature',
        body: 'The COI is not submitted until the e-signature succeeds.',
        expectedAction: 'Click Confirm Signature',
        successState: 'COI is submitted, this is a two step authentication process'
      },
      {
        targetId: 'coi-status',
        screen: 'coi-form',
        title: 'Verify submitted status',
        body: 'The submitted status confirms the form moved into review.',
        expectedAction: 'Click Submitted status',
        successState: 'COI submission training complete'
      }
    ]
  },
  {
    id: 'review-coi',
    title: 'Review a COI Submission',
    group: 'COI',
    role: 'COI Reviewer',
    route: '/dsmb/coi-dashboard',
    duration: '7 steps',
    summary: 'Open a COI task, review responses, select outcome, and submit review.',
    steps: [
      {
        targetId: 'coi-dashboard-link',
        screen: 'dsmb-list',
        title: 'Open COI Dashboard',
        body: 'COI reviewers work from the COI Dashboard queue.',
        expectedAction: 'Click COI Dashboard',
        successState: 'COI Dashboard opens'
      },
      {
        targetId: 'coi-filter-my-task',
        screen: 'coi-dashboard',
        title: 'Filter to assigned work',
        body: 'Use My Tasks to focus on assigned COI reviews.',
        expectedAction: 'Click My Tasks',
        successState: 'Task list is filtered'
      },
      {
        targetId: 'coi-dashboard-row',
        screen: 'coi-dashboard',
        title: 'Open COI record',
        body: 'Open the COI form from the member-name link in the COI Forms table.',
        expectedAction: 'Click Kellogg, Dean L',
        successState: 'COI review form opens'
      },
      {
        targetId: 'coi-review-responses',
        screen: 'coi-review',
        title: 'Review responses',
        body: 'Review disclosed conflicts and supporting details.',
        expectedAction: 'Click Response Summary',
        successState: 'Responses are reviewed'
      },
      {
        targetId: 'coi-review-outcome',
        screen: 'coi-review',
        title: 'Select outcome',
        body: 'Choose the review outcome based on the disclosed information.',
        expectedAction: 'Click Approved',
        successState: 'Outcome is selected'
      },
      {
        targetId: 'coi-review-comments',
        screen: 'coi-review',
        title: 'Add comments',
        body: 'Reviewer comments support the decision.',
        expectedAction: 'Click Comments',
        successState: 'Comments are entered'
      },
      {
        targetId: 'coi-review-submit',
        screen: 'coi-review',
        title: 'Submit review',
        body: 'Submitting advances the COI workflow.',
        expectedAction: 'Click Submit Review',
        successState: 'COI review training complete'
      }
    ]
  },
  {
    id: 'member-approval',
    title: 'Review Member Approval Package',
    group: 'Member Approval',
    role: 'Member Approval Reviewer',
    route: '/dsmb/member-approval-dashboard',
    duration: '4 steps',
    summary: 'Review a package, select eligibility outcome, and submit.',
    steps: [
      {
        targetId: 'member-package-row',
        screen: 'member-dashboard',
        title: 'Open package version',
        body: 'Package version opens the member approval package.',
        expectedAction: 'Click Package Version 3',
        successState: 'Package opens'
      },
      {
        targetId: 'member-outcome',
        screen: 'member-package',
        title: 'Select eligibility outcome',
        body: 'Choose the eligibility outcome from the pending review member row.',
        expectedAction: 'Select consultant-only eligibility',
        successState: 'Outcome is selected'
      },
      {
        targetId: 'member-comments',
        screen: 'member-package',
        title: 'Add comments',
        body: 'Some outcomes require supporting comments.',
        expectedAction: 'Click Reviewer Comments',
        successState: 'Comments are entered'
      },
      {
        targetId: 'member-submit',
        screen: 'member-package',
        title: 'Complete COI review',
        body: 'Completing the COI review records the reviewer decision and advances the package.',
        expectedAction: 'Click COI Review Complete',
        successState: 'Member approval training complete'
      }
    ]
  },
  {
    id: 'ismso-written-review',
    title: 'ISM/SO Written Email Review',
    group: 'ISM/SO',
    role: 'ISM/SO Manager',
    route: '/dsmb/ismso-list',
    duration: '9 steps',
    summary: 'Switch to ISM/SO mode and publish a written email review meeting.',
    steps: [
      {
        targetId: 'nav-safety',
        screen: 'home',
        title: 'Open DSMB/ISM/SO',
        body: 'Begin from the CROMS home page and open the DSMB/ISM/SO workspace.',
        expectedAction: 'Click DSMB/ISM/SO',
        successState: 'DSMB List opens'
      },
      {
        targetId: 'ismso-row',
        screen: 'dsmb-list',
        title: 'Open ISM/SO workspace',
        body: 'ISM/SO details use shared panels with different labels and workflows.',
        expectedAction: 'Click Training ISM/SO Office 001',
        successState: 'ISM/SO Details opens'
      },
      {
        targetId: 'add-meeting',
        screen: 'ismso-details',
        title: 'Add written review meeting',
        body: 'Create the written email review from the Meetings panel.',
        expectedAction: 'Click Add Meeting',
        successState: 'Meeting modal opens'
      },
      {
        targetId: 'written-conduct',
        screen: 'meeting-modal',
        title: 'Confirm written review conduct',
        body: 'Written Email Review controls meeting and notification behavior.',
        expectedAction: 'Click Written Email Review',
        successState: 'Written review conduct is selected'
      },
      {
        targetId: 'meeting-save',
        screen: 'meeting-modal',
        title: 'Save written review',
        body: 'The written review starts as a Draft meeting.',
        expectedAction: 'Click Save',
        successState: 'Meeting Details opens'
      },
      {
        targetId: 'draft-email',
        screen: 'meeting-details',
        title: 'Draft written review email',
        body: 'The notification carries written review instructions and materials.',
        expectedAction: 'Click Draft Email',
        successState: 'Email modal opens'
      },
      {
        targetId: 'publish-email',
        screen: 'email-modal',
        title: 'Publish written review',
        body: 'Publishing queues the written review notification.',
        expectedAction: 'Click Publish',
        successState: 'Review is Published'
      },
      {
        targetId: 'meeting-status',
        screen: 'meeting-details',
        title: 'Verify Published status',
        body: 'The ISM/SO written review is now active for participants.',
        expectedAction: 'Click Published status',
        successState: 'ISM/SO training complete'
      }
    ]
  }
];

(function alignTrainingListToCurrentRoles() {
  const sourceTrainings = window.DSMB_TRAININGS || [];
  const byId = sourceTrainings.reduce((map, training) => {
    map[training.id] = training;
    return map;
  }, {});

  function cloneTraining(sourceId, overrides) {
    const source = byId[sourceId];
    if (!source) {
      return null;
    }

    return {
      ...source,
      ...overrides,
      steps: source.steps.map(step => ({ ...step }))
    };
  }

  function findSpecificMeeting(id, role, group) {
    return {
      id,
      title: 'Find a Specific Meeting/Review',
      group,
      role,
      route: '/dsmb/:dsmbId/dsmb-details/:meetingId/meeting-details',
      duration: '7 steps',
      summary: 'Open a DSMB, locate a meeting, and review meeting information, agenda, documents, and notifications.',
      steps: [
        {
          targetId: 'nav-safety',
          screen: 'dashboard',
          title: 'Open DSMB/ISM/SO',
          body: 'Start from the CROMS home page and open the DSMB/ISM/SO workspace.',
          expectedAction: 'Click DSMB/ISM/SO',
          successState: 'DSMB List opens'
        },
        {
          targetId: 'entity-row',
          screen: 'dsmb-list',
          title: 'Select a DSMB',
          body: 'Select the DSMB name from the list to open the DSMB Details page.',
          expectedAction: 'Click Training DSMB Board 001',
          successState: 'DSMB Details opens'
        },
        {
          targetId: 'meetings-panel',
          screen: 'details',
          title: 'Open Meetings',
          body: 'Use the Meetings panel to view the meetings associated with the DSMB.',
          expectedAction: 'Click Meetings',
          successState: 'Meetings panel opens'
        },
        {
          targetId: 'new-meeting-link',
          screen: 'details',
          title: 'Open a specific meeting',
          body: 'Select one of the hyperlinked meetings under Meeting Date/Time.',
          expectedAction: 'Click 06/18/2026 10:00 AM - 12:00 PM ET',
          successState: 'Meeting Details opens'
        },
        {
          targetId: 'meeting-information-panels',
          screen: 'meeting-details',
          title: 'Review meeting information',
          body: 'Select any of the panels for specific meeting information.',
          expectedAction: 'Click any meeting information panel',
          successState: 'Meeting information panels are reviewed'
        },
        {
          targetId: 'agenda-panel',
          screen: 'meeting-details',
          title: 'Review agenda',
          body: 'Open the Agenda section to review meeting agenda information.',
          expectedAction: 'Click Agenda',
          successState: 'Agenda section is reviewed'
        },
        {
          targetId: 'documents-panel',
          screen: 'meeting-details',
          title: 'Review meeting documents',
          body: 'Select Meeting Documents to see documents associated with the meeting.',
          expectedAction: 'Click Meeting Documents',
          successState: 'Meeting documents are visible'
        }
      ]
    };
  }

  function executiveSecretaryHomeStart(training) {
    if (!training || training.role !== 'Executive Secretary') {
      return training;
    }

    const homeStep = {
      targetId: 'executive-secretary-dsmb-tile',
      screen: 'dashboard',
      title: 'Open DSMB/ISM/SO',
      body: 'Start from the Executive Secretary homepage and open the DSMB/ISM/SO workspace.',
      expectedAction: 'Click DSMB/ISM/SO',
      successState: 'DSMB List opens'
    };

    const steps = training.steps[0]?.targetId === 'nav-safety'
      ? [{ ...training.steps[0], ...homeStep }, ...training.steps.slice(1)]
      : [homeStep, ...training.steps];

    return {
      ...training,
      duration: `${steps.length} steps`,
      steps
    };
  }

  function programOfficerHomeStart(training) {
    if (!training || training.role !== 'Program Officer') {
      return training;
    }

    const homeStep = {
      targetId: 'nav-safety',
      screen: 'dashboard',
      title: 'Open DSMB/ISM/SO',
      body: 'Start from the Program Officer homepage and open the DSMB/ISM/SO workspace.',
      expectedAction: 'Click DSMB/ISM/SO',
      successState: 'Program Officer DSMB list opens'
    };

    const steps = training.steps[0]?.targetId === 'nav-safety'
      ? [{ ...training.steps[0], ...homeStep }, ...training.steps.slice(1)]
      : [homeStep, ...training.steps];

    return {
      ...training,
      duration: `${steps.length} steps`,
      steps
    };
  }

  function dsmbMemberHomeStart(training) {
    if (!training || training.role !== 'DSMB Member') {
      return training;
    }

    const homeStep = {
      targetId: 'nav-safety',
      screen: 'dashboard',
      title: 'Open DSMB/ISM/SO',
      body: 'Start from the DSMB Member homepage and open the DSMB/ISM/SO workspace.',
      expectedAction: 'Click DSMB/ISM/SO',
      successState: 'DSMB list opens'
    };

    const steps = training.steps[0]?.targetId === 'nav-safety'
      ? [{ ...training.steps[0], ...homeStep }, ...training.steps.slice(1)]
      : [homeStep, ...training.steps];

    return {
      ...training,
      duration: `${steps.length} steps`,
      steps
    };
  }

  function appendParticipantAccessSteps(training) {
    if (!training) {
      return training;
    }

    const participantSteps = [
      {
        targetId: 'participants-panel',
        screen: 'meeting-details',
        title: 'Open Participants',
        body: 'After publishing the meeting, click Participants to view participant groups and agenda-item access.',
        expectedAction: 'Click Participants',
        successState: 'Participants panel opens'
      },
      {
        targetId: 'agenda-access-toggle',
        screen: 'meeting-details',
        title: 'Review participant agenda access',
        body: 'Under each participant type and name, toggles provide or deny access to each agenda item.',
        expectedAction: 'Click agenda access toggle',
        successState: 'Agenda access is reviewed'
      }
    ];
    const publishIndex = training.steps.findIndex((step) => step.targetId === 'publish-email');
    const insertAt = publishIndex >= 0 ? publishIndex + 1 : training.steps.length;
    const steps = [
      ...training.steps.slice(0, insertAt),
      ...participantSteps,
      ...training.steps.slice(insertAt)
    ];

    return {
      ...training,
      duration: `${steps.length} steps`,
      steps
    };
  }

  function createAndPublishVirtualMeetingTraining(group) {
    const training = {
      id: 'create-meeting-executive-secretary',
      title: 'Create and Publish a Virtual Meeting',
      group,
      role: 'Executive Secretary',
      route: '/dsmb/:dsmbId/dsmb-details/:meetingId/meeting-details',
      duration: '15 steps',
      summary: 'Select a DSMB or ISM/SO, create the virtual meeting shell, and publish the meeting notification.',
      steps: [
        {
          targetId: 'nav-safety',
          screen: 'dashboard',
          title: 'Open DSMB/ISM/SO',
          body: 'Start from the Executive Secretary homepage and open the DSMB/ISM/SO workspace.',
          expectedAction: 'Click DSMB/ISM/SO',
          successState: 'DSMB List opens'
        },
        {
          targetId: 'entity-row',
          screen: 'dsmb-list',
          title: 'Select the DSMB',
          body: 'Open the DSMB or ISM/SO record before creating the virtual meeting.',
          expectedAction: 'Click the hyperlinked DSMB name',
          successState: 'DSMB Details page opens'
        },
        {
          targetId: 'meetings-panel',
          screen: 'details',
          title: 'Open Meetings',
          body: 'Meetings begin from the DSMB or ISM/SO details workspace.',
          expectedAction: 'Click Meetings',
          successState: 'Meetings panel expands'
        },
        {
          targetId: 'add-meeting',
          screen: 'details',
          title: 'Add meeting',
          body: 'Create the meeting shell before publishing the meeting notification.',
          expectedAction: 'Click Add Meeting',
          successState: 'Meeting modal opens'
        },
        {
          targetId: 'meeting-date-time',
          screen: 'meeting-modal',
          title: 'Add meeting date and time',
          body: 'Enter the meeting start date/time and end date/time before selecting meeting details.',
          expectedAction: 'Enter meeting start and end dates and times',
          successState: 'Meeting date and time are entered'
        },
        {
          targetId: 'meeting-type',
          screen: 'meeting-modal',
          title: 'Choose meeting type',
          body: 'Meeting type helps frame the meeting purpose.',
          expectedAction: 'Select Safety Review',
          successState: 'Meeting type is selected'
        },
        {
          targetId: 'meeting-conduct',
          screen: 'meeting-modal',
          title: 'Choose conduct mode',
          body: 'Select Virtual so the meeting can include web conference details.',
          expectedAction: 'Click Virtual',
          successState: 'Virtual conduct is selected'
        },
        {
          targetId: 'meeting-save',
          screen: 'meeting-modal',
          title: 'Save draft meeting',
          body: 'New meetings start in Draft status. Saving returns you to the DSMB Details meeting list.',
          expectedAction: 'Click Save',
          successState: 'Meetings list opens'
        },
        {
          targetId: 'new-meeting-link',
          screen: 'details',
          title: 'Open the draft meeting',
          body: 'Return to the Meetings section and select the newly created Draft meeting.',
          expectedAction: 'Click 06/18/2026 10:00 AM - 12:00 PM ET',
          successState: 'Meeting Details opens'
        },
        {
          targetId: 'agenda-panel',
          screen: 'meeting-details',
          title: 'Open Agenda',
          body: 'Agenda items should be added before publishing the virtual meeting notification.',
          expectedAction: 'Click Agenda',
          successState: 'Agenda panel opens'
        },
        {
          targetId: 'add-agenda',
          screen: 'meeting-details',
          title: 'Add agenda item',
          body: 'Open the agenda item modal to add the meeting agenda details.',
          expectedAction: 'Click Add Agenda Item',
          successState: 'Agenda modal opens'
        },
        {
          targetId: 'agenda-date-time',
          screen: 'agenda-modal',
          title: 'Add agenda date and time',
          body: 'Enter the agenda item date/time and agenda title before selecting agenda details.',
          expectedAction: 'Enter agenda date, time, and title',
          successState: 'Agenda date and time are entered'
        },
        {
          targetId: 'agenda-study',
          screen: 'agenda-modal',
          title: 'Choose agenda type',
          body: 'Select the agenda type that describes the agenda item purpose.',
          expectedAction: 'Select Safety Review',
          successState: 'Agenda type is selected'
        },
        {
          targetId: 'agenda-type',
          screen: 'agenda-modal',
          title: 'Choose session type',
          body: 'Select whether this agenda item is open, closed, executive, or administrative.',
          expectedAction: 'Select Open',
          successState: 'Session type is selected'
        },
        {
          targetId: 'agenda-discussion',
          screen: 'agenda-modal',
          title: 'Choose discussion type',
          body: 'Select the discussion type for the agenda item.',
          expectedAction: 'Select Discussion',
          successState: 'Discussion type is selected'
        },
        {
          targetId: 'agenda-save',
          screen: 'agenda-modal',
          title: 'Save agenda item',
          body: 'Save the agenda item so it appears in the meeting agenda table.',
          expectedAction: 'Click Save',
          successState: 'Agenda item is saved'
        },
        {
          targetId: 'draft-email',
          screen: 'meeting-details',
          title: 'Draft meeting email',
          body: 'Meeting publication starts by reviewing the notification email.',
          expectedAction: 'Click Draft Email',
          successState: 'Email modal opens'
        },
        {
          targetId: 'email-recipients',
          screen: 'email-modal',
          title: 'Review recipients',
          body: 'Check To, Cc, and Bcc before sending.',
          expectedAction: 'Click Recipients',
          successState: 'Recipients are reviewed'
        },
        {
          targetId: 'email-body',
          screen: 'email-modal',
          title: 'Add teams dial in information to body of email',
          body: 'Add or confirm the Teams dial-in details in the meeting email body.',
          expectedAction: 'Add dial in meeting information to the body of the email',
          successState: 'Draft reviewed'
        },
        {
          targetId: 'save-draft',
          screen: 'email-modal',
          title: 'Save draft',
          body: 'Saving creates or updates the draft email.',
          expectedAction: 'Click Save Draft',
          successState: 'Draft is saved'
        },
        {
          targetId: 'preview-email',
          screen: 'email-modal',
          title: 'Preview notification',
          body: 'Preview gives one more checkpoint before publishing.',
          expectedAction: 'Click Preview',
          successState: 'Preview is opened'
        },
        {
          targetId: 'publish-email',
          screen: 'email-modal',
          title: 'Publish meeting',
          body: 'Publishing sends or queues notifications and moves the meeting from Draft to Published.',
          expectedAction: 'Click Publish',
          successState: 'Meeting status changes to Published'
        },
        {
          targetId: 'meeting-status',
          screen: 'meeting-details',
          title: 'Verify Published status',
          body: 'Published status confirms the meeting notification workflow is complete.',
          expectedAction: 'Click Published status',
          successState: 'Publication training complete'
        }
      ]
    };

    return appendParticipantAccessSteps(training);
  }

  function createAndPublishWrittenReviewMeetingTraining(group) {
    const training = {
      id: 'written-review-meeting-executive-secretary',
      title: 'Create and Publish a Written Review Meeting',
      group,
      role: 'Executive Secretary',
      route: '/dsmb/:dsmbId/dsmb-details/:meetingId/meeting-details',
      duration: '15 steps',
      summary: 'Create a written review meeting and publish the written review notification.',
      steps: [
        {
          targetId: 'nav-safety',
          screen: 'dashboard',
          title: 'Open DSMB/ISM/SO',
          body: 'Start from the Executive Secretary homepage and open the DSMB/ISM/SO workspace.',
          expectedAction: 'Click DSMB/ISM/SO',
          successState: 'DSMB List opens'
        },
        {
          targetId: 'entity-row',
          screen: 'dsmb-list',
          title: 'Select the DSMB',
          body: 'Open the DSMB or ISM/SO record before creating the written review meeting.',
          expectedAction: 'Click the hyperlinked DSMB name',
          successState: 'DSMB Details page opens'
        },
        {
          targetId: 'meetings-panel',
          screen: 'details',
          title: 'Open Meetings',
          body: 'Meetings begin from the DSMB or ISM/SO details workspace.',
          expectedAction: 'Click Meetings',
          successState: 'Meetings panel expands'
        },
        {
          targetId: 'add-meeting',
          screen: 'details',
          title: 'Add written review meeting',
          body: 'Create the meeting shell before publishing the written review notification.',
          expectedAction: 'Click Add Meeting',
          successState: 'Meeting modal opens'
        },
        {
          targetId: 'meeting-date-time',
          screen: 'meeting-modal',
          title: 'Add meeting date and time',
          body: 'Enter the meeting start date/time and end date/time before selecting meeting details.',
          expectedAction: 'Enter meeting start and end dates and times',
          successState: 'Meeting date and time are entered'
        },
        {
          targetId: 'meeting-type',
          screen: 'meeting-modal',
          title: 'Choose meeting type',
          body: 'Meeting type helps frame the meeting purpose.',
          expectedAction: 'Select Safety Review',
          successState: 'Meeting type is selected'
        },
        {
          targetId: 'written-conduct',
          screen: 'meeting-modal',
          title: 'Choose conduct mode',
          body: 'Select Written Email Review for the written review meeting.',
          expectedAction: 'Select Written Email Review',
          successState: 'Written Email Review conduct is selected'
        },
        {
          targetId: 'meeting-save',
          screen: 'meeting-modal',
          title: 'Save draft meeting',
          body: 'New meetings start in Draft status. Saving returns you to the ISM/SO Details meeting list.',
          expectedAction: 'Click Save',
          successState: 'Meetings list opens'
        },
        {
          targetId: 'new-meeting-link',
          screen: 'details',
          title: 'Open the draft meeting',
          body: 'Return to the Meetings section and select the newly created Draft meeting.',
          expectedAction: 'Click 07/31/2026 12:00 PM - 01:00 PM ET',
          successState: 'Meeting Details opens'
        },
        {
          targetId: 'agenda-panel',
          screen: 'meeting-details',
          title: 'Open Agenda',
          body: 'Agenda items should be added before publishing the written review notification.',
          expectedAction: 'Click Agenda',
          successState: 'Agenda panel opens'
        },
        {
          targetId: 'add-agenda',
          screen: 'meeting-details',
          title: 'Add agenda item',
          body: 'Open the agenda item modal to add the meeting agenda details.',
          expectedAction: 'Click Add Agenda Item',
          successState: 'Agenda modal opens'
        },
        {
          targetId: 'agenda-date-time',
          screen: 'agenda-modal',
          title: 'Add agenda date and time',
          body: 'Enter the agenda item date/time and agenda title before selecting agenda details.',
          expectedAction: 'Enter agenda date, time, and title',
          successState: 'Agenda date and time are entered'
        },
        {
          targetId: 'agenda-study',
          screen: 'agenda-modal',
          title: 'Choose agenda type',
          body: 'Select the agenda type that describes the agenda item purpose.',
          expectedAction: 'Select Safety Review',
          successState: 'Agenda type is selected'
        },
        {
          targetId: 'agenda-type',
          screen: 'agenda-modal',
          title: 'Choose session type',
          body: 'Select whether this agenda item is open, closed, executive, or administrative.',
          expectedAction: 'Select Open',
          successState: 'Session type is selected'
        },
        {
          targetId: 'agenda-discussion',
          screen: 'agenda-modal',
          title: 'Choose discussion type',
          body: 'Select the discussion type for the agenda item.',
          expectedAction: 'Select Discussion',
          successState: 'Discussion type is selected'
        },
        {
          targetId: 'agenda-save',
          screen: 'agenda-modal',
          title: 'Save agenda item',
          body: 'Save the agenda item so it appears in the meeting agenda table.',
          expectedAction: 'Click Save',
          successState: 'Agenda item is saved'
        },
        {
          targetId: 'draft-email',
          screen: 'meeting-details',
          title: 'Draft written review email',
          body: 'Written review publication starts by reviewing the notification email.',
          expectedAction: 'Click Draft Email',
          successState: 'Email modal opens'
        },
        {
          targetId: 'email-recipients',
          screen: 'email-modal',
          title: 'Review recipients',
          body: 'Check To, Cc, and Bcc before sending.',
          expectedAction: 'Click Recipients',
          successState: 'Recipients are reviewed'
        },
        {
          targetId: 'email-body',
          screen: 'email-modal',
          title: 'Review written review instructions',
          body: 'Add or confirm the written review instructions in the email body.',
          expectedAction: 'Add written review instructions to the body of the email',
          successState: 'Draft reviewed'
        },
        {
          targetId: 'save-draft',
          screen: 'email-modal',
          title: 'Save draft',
          body: 'Saving creates or updates the draft email.',
          expectedAction: 'Click Save Draft',
          successState: 'Draft is saved'
        },
        {
          targetId: 'preview-email',
          screen: 'email-modal',
          title: 'Preview notification',
          body: 'Preview gives one more checkpoint before publishing.',
          expectedAction: 'Click Preview',
          successState: 'Preview is opened'
        },
        {
          targetId: 'publish-email',
          screen: 'email-modal',
          title: 'Publish written review',
          body: 'Publishing sends or queues notifications and moves the meeting from Draft to Published.',
          expectedAction: 'Click Publish',
          successState: 'Meeting status changes to Published'
        },
        {
          targetId: 'meeting-status',
          screen: 'meeting-details',
          title: 'Verify Published status',
          body: 'Published status confirms the written review notification workflow is complete.',
          expectedAction: 'Click Published status',
          successState: 'Written review training complete'
        }
      ]
    };

    return appendParticipantAccessSteps(training);
  }

  function initiateDocumentApprovalWorkflow(group) {
    return {
      id: 'initiate-document-approval-executive-secretary',
      title: 'Initiate Document Approval Workflow',
      group,
      role: 'Executive Secretary',
      route: '/dsmb/:dsmbId/dsmb-details',
      duration: '8 steps',
      summary: 'Add a DSMB document and initiate the document approval workflow.',
      steps: [
        {
          targetId: 'nav-safety',
          screen: 'dashboard',
          title: 'Open DSMB/ISM/SO',
          body: 'Start from the Executive Secretary homepage and open the DSMB/ISM/SO workspace.',
          expectedAction: 'Click DSMB/ISM/SO',
          successState: 'DSMB List opens'
        },
        {
          targetId: 'entity-row',
          screen: 'dsmb-list',
          title: 'Select DSMB Name',
          body: 'Select Zimmerman (Nightlight; R01 AG075010) from the DSMB List.',
          expectedAction: 'Click Zimmerman (Nightlight; R01 AG075010)',
          successState: 'DSMB Details opens'
        },
        {
          targetId: 'documents-panel',
          screen: 'details',
          title: 'Open Documents',
          body: 'Open the Documents panel from DSMB Details.',
          expectedAction: 'Click Documents',
          successState: 'Documents panel opens'
        },
        {
          targetId: 'add-document',
          screen: 'documents',
          title: 'Add document',
          body: 'Start a new DSMB document record from the Documents table.',
          expectedAction: 'Click Add Document',
          successState: 'Document modal opens'
        },
        {
          targetId: 'document-category',
          screen: 'document-modal',
          title: 'Choose document category',
          body: 'Select Clarification Memo or Meeting Summary and Recommendations as the document category.',
          expectedAction: 'Select Clarification Memo',
          successState: 'Document category is selected'
        },
        {
          targetId: 'document-save',
          screen: 'document-modal',
          title: 'Save document',
          body: 'Add the document so it appears under Documents.',
          expectedAction: 'Click Add',
          successState: 'Document row appears'
        },
        {
          targetId: 'document-row-new',
          screen: 'documents',
          title: 'Confirm document was added',
          body: 'Confirm Doc11.docx appears under Documents before initiating approval.',
          expectedAction: 'Click Doc11.docx',
          successState: 'Document was added'
        },
        {
          targetId: 'document-review-action',
          screen: 'documents',
          title: 'Initiate document approval',
          body: 'When the document is ready for review, initiate approval. CROMS sets the document status to Final, emails the DSMB Chair, and shows approval status as Pending.',
          expectedAction: 'Click Initiate Document Approval',
          successState: 'Approval status is Pending'
        }
      ]
    };
  }

  const dsmbMemberGroup = 'DSMB Members / Independent Safety Monitors / Safety Officers';
  const programOfficerGroup = 'Program Officers';
  const studyTeamGroup = 'Study Team Members';
  const executiveSecretaryGroup = 'Executive Secretaries';

  window.DSMB_TRAININGS = [
    cloneTraining('submit-coi', {
      id: 'submit-coi-dsmb-member',
      group: dsmbMemberGroup,
      role: 'DSMB Member',
      title: 'Complete and Submit COI Form'
    }),
    cloneTraining('find-entity-dsmb-member', {
      group: dsmbMemberGroup,
      role: 'DSMB Member'
    }),
    findSpecificMeeting('find-specific-meeting-dsmb-member', 'DSMB Member', dsmbMemberGroup),
    cloneTraining('upload-document', {
      id: 'upload-document-dsmb-member',
      group: dsmbMemberGroup,
      role: 'DSMB Member'
    }),
    cloneTraining('check-out-document', {
      id: 'check-out-document-dsmb-member',
      group: dsmbMemberGroup,
      role: 'DSMB Member'
    }),
    cloneTraining('check-in-document', {
      id: 'check-in-document-dsmb-member',
      group: dsmbMemberGroup,
      role: 'DSMB Member'
    }),
    cloneTraining('approve-document', {
      id: 'approve-document-dsmb-member',
      group: dsmbMemberGroup,
      role: 'DSMB Member'
    }),

    cloneTraining('review-coi', {
      id: 'review-submit-coi-determination-program-officer',
      title: 'Review and Submit Determination of COI Form',
      group: programOfficerGroup,
      role: 'Program Officer',
      summary: 'Review submitted COI responses, select a determination, and submit the review.'
    }),
    cloneTraining('find-entity-program-officer', {
      group: programOfficerGroup,
      role: 'Program Officer'
    }),
    findSpecificMeeting('find-specific-meeting-program-officer', 'Program Officer', programOfficerGroup),
    cloneTraining('upload-document', {
      id: 'upload-document-program-officer',
      group: programOfficerGroup,
      role: 'Program Officer'
    }),
    cloneTraining('check-out-document', {
      id: 'check-out-document-program-officer',
      group: programOfficerGroup,
      role: 'Program Officer'
    }),
    cloneTraining('check-in-document', {
      id: 'check-in-document-program-officer',
      group: programOfficerGroup,
      role: 'Program Officer'
    }),
    cloneTraining('approve-document', {
      id: 'approve-document-program-officer',
      group: programOfficerGroup,
      role: 'Program Officer'
    }),

    cloneTraining('find-entity-study-team-member', {
      group: studyTeamGroup,
      role: 'Study Team Member'
    }),
    findSpecificMeeting('find-specific-meeting-study-team-member', 'Study Team Member', studyTeamGroup),
    cloneTraining('upload-document', {
      id: 'upload-document-study-team-member',
      group: studyTeamGroup,
      role: 'Study Team Member'
    }),

    findSpecificMeeting('find-specific-meeting-executive-secretary', 'Executive Secretary', executiveSecretaryGroup),
    cloneTraining('find-entity-program-officer', {
      id: 'find-entity-executive-secretary',
      title: 'Find a DSMB or ISM/SO - Executive Secretary',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary',
      summary: 'Locate an assigned DSMB or ISM/SO from the Executive Secretary home and list views.'
    }),
    cloneTraining('create-entity', {
      id: 'create-entity-executive-secretary',
      title: 'Create a DSMB or ISM/SO',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary',
      summary: 'Create a DSMB or ISM/SO shell and associate the first study.'
    }),
    cloneTraining('add-member', {
      id: 'add-member-executive-secretary',
      title: 'Add DSMB/ISM/SO members to a DSMB or ISM/SO',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary',
      summary: 'Select a DSMB or ISM/SO, assign a person, and save the member role.'
    }),
    createAndPublishVirtualMeetingTraining(executiveSecretaryGroup),
    cloneTraining('run-meeting', {
      id: 'run-meeting-executive-secretary',
      title: 'Facilitating a Virtual Meeting',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary',
      summary: 'Start a published meeting, view participants, and end the meeting.'
    }),
    cloneTraining('report-coi', {
      id: 'initiate-coi-executive-secretary',
      title: 'Initiate COI Review Workflow',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary',
      summary: 'Select a DSMB or ISM/SO, add an ad hoc member, and initiate the COI notification.'
    }),
    createAndPublishWrittenReviewMeetingTraining(executiveSecretaryGroup),
    initiateDocumentApprovalWorkflow(executiveSecretaryGroup),
    cloneTraining('upload-document', {
      id: 'upload-document-executive-secretary',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary'
    }),
    cloneTraining('check-out-document', {
      id: 'check-out-document-executive-secretary',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary'
    }),
    cloneTraining('check-in-document', {
      id: 'check-in-document-executive-secretary',
      group: executiveSecretaryGroup,
      role: 'Executive Secretary'
    })
  ].filter(Boolean).map(dsmbMemberHomeStart).map(programOfficerHomeStart).map(executiveSecretaryHomeStart);
})();
