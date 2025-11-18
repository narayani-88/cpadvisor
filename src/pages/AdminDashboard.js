/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../config/api';
import './AdminDashboard.css';

const initialBankPartnerFormState = {
  id: null,
  partner_name: '',
  prs_loan_comission: '',
  bus_loan_comission: '',
  link: '',
  logo: '',
  status: 1,
  sortorder: 0
};

const initialCityFormState = {
  id: null,
  city_name: '',
  state_id: '',
  status: 1
};

const initialStateFormState = {
  id: null,
  state_name: '',
  state_code: '',
  status: 1,
  sortorder: 0
};

const initialUserFormState = {
  id: null,
  fname: '',
  mname: '',
  lname: '',
  gender: '',
  email: '',
  contact_no: '',
  user_type: '',
  user_role: '',
  status: 1,
  created_by: 'Admin'
};

const initialUserRoleFormState = {
  id: null,
  role_name: '',
  status: 1
};

const initialUserTypeFormState = {
  id: null,
  type_name: '',
  status: 1
};

const AdminDashboard = () => {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [bankPartners, setBankPartners] = useState([]);
  const [users, setUsers] = useState([]);
  const [userRoles, setUserRoles] = useState([]);
  const [userTypes, setUserTypes] = useState([]);
  const [cities, setCities] = useState([]);
  const [states, setStates] = useState([]);
  const [cmsPages, setCmsPages] = useState([]);
  const [agentRequests, setAgentRequests] = useState([]);
  const [loanApplications, setLoanApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState('');
  const [isMobileView, setIsMobileView] = useState(false);
  const [isSidebarDrawerOpen, setIsSidebarDrawerOpen] = useState(false);
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState(false);
  const [bankPartnerModalOpen, setBankPartnerModalOpen] = useState(false);
  const [isEditingBankPartner, setIsEditingBankPartner] = useState(false);
  const [bankPartnerForm, setBankPartnerForm] = useState(initialBankPartnerFormState);
  const [bankPartnerActionLoading, setBankPartnerActionLoading] = useState(false);
  const [bankPartnerActionError, setBankPartnerActionError] = useState('');
  const [bankPartnerNotice, setBankPartnerNotice] = useState(null);
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [isEditingCity, setIsEditingCity] = useState(false);
  const [cityForm, setCityForm] = useState(initialCityFormState);
  const [cityActionLoading, setCityActionLoading] = useState(false);
  const [cityActionError, setCityActionError] = useState('');
  const [cityNotice, setCityNotice] = useState(null);
  const [stateModalOpen, setStateModalOpen] = useState(false);
  const [isEditingState, setIsEditingState] = useState(false);
  const [stateForm, setStateForm] = useState(initialStateFormState);
  const [stateActionLoading, setStateActionLoading] = useState(false);
  const [stateActionError, setStateActionError] = useState('');
  const [stateNotice, setStateNotice] = useState(null);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [userForm, setUserForm] = useState(initialUserFormState);
  const [userActionLoading, setUserActionLoading] = useState(false);
  const [userActionError, setUserActionError] = useState('');
  const [userNotice, setUserNotice] = useState(null);
  const [userRoleModalOpen, setUserRoleModalOpen] = useState(false);
  const [isEditingUserRole, setIsEditingUserRole] = useState(false);
  const [userRoleForm, setUserRoleForm] = useState(initialUserRoleFormState);
  const [userRoleActionLoading, setUserRoleActionLoading] = useState(false);
  const [userRoleActionError, setUserRoleActionError] = useState('');
  const [userRoleNotice, setUserRoleNotice] = useState(null);
  const [userTypeModalOpen, setUserTypeModalOpen] = useState(false);
  const [isEditingUserType, setIsEditingUserType] = useState(false);
  const [userTypeForm, setUserTypeForm] = useState(initialUserTypeFormState);
  const [userTypeActionLoading, setUserTypeActionLoading] = useState(false);
  const [userTypeActionError, setUserTypeActionError] = useState('');
  const [userTypeNotice, setUserTypeNotice] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    
    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }

    // Load initial data
    loadBankPartners();
    loadUsers();
    loadUserRoles();
    loadUserTypes();
    loadCities();
    loadStates();
    loadCmsPages();
    loadAgentRequests();
    loadLoanApplications();
    
    const handleResize = () => {
      const isMobile = window.innerWidth < 992;
      setIsMobileView(isMobile);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [navigate]);

  useEffect(() => {
    if (isMobileView) {
      setIsSidebarDrawerOpen(false);
    }
  }, [isMobileView]);

  const loadBankPartners = async () => {
    try {
      setLoading(true);
      console.log('Loading bank partners from:', API_ENDPOINTS.BANK_PARTNERS);
      const response = await fetch(API_ENDPOINTS.BANK_PARTNERS);
      const data = await response.json();
      console.log('Bank partners data:', data);
      setBankPartners(data);
    } catch (error) {
      console.error('Error loading bank partners:', error);
      // Set fallback data if API fails
      setBankPartners([
        { id: 1, partner_name: 'ABFL Udyog Plus', logo: 'bank/adityabirlafinance.png', prs_loan_comission: '2', bus_loan_comission: '2' },
        { id: 2, partner_name: 'Aditya Birla Finance', logo: 'bank/adityabirlafinance.png', prs_loan_comission: '2' },
        { id: 3, partner_name: 'Axis Bank Credit Card', logo: 'bank/axis-bank.jpg' },
        { id: 4, partner_name: 'Bajaj Finance Instant', logo: 'bank/Bajaj_Finserv_Logo.png', prs_loan_comission: '1' },
        { id: 5, partner_name: 'Chola', logo: 'bank/Cholamandalam.png', prs_loan_comission: '2' },
        { id: 6, partner_name: 'Credit Saison', logo: 'bank/credit-saison.jpeg', bus_loan_comission: '2' },
        { id: 7, partner_name: 'HDFC Bank', logo: 'bank/hdfc-bank-logo.jpg', prs_loan_comission: '1.5' },
        { id: 8, partner_name: 'IIFL Finance', logo: 'bank/iifl-logo.gif', prs_loan_comission: '2' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const openBankPartnerModal = (partner = null) => {
    if (partner) {
      setBankPartnerForm({
        id: partner.id,
        partner_name: partner.partner_name || '',
        prs_loan_comission: partner.prs_loan_comission || '',
        bus_loan_comission: partner.bus_loan_comission || '',
        link: partner.link || '',
        logo: partner.logo || '',
        status: typeof partner.status === 'number' ? partner.status : 1,
        sortorder: partner.sortorder ?? partner.id ?? 0
      });
      setIsEditingBankPartner(true);
    } else {
      setBankPartnerForm({
        ...initialBankPartnerFormState,
        sortorder: bankPartners.length + 1,
        status: 1
      });
      setIsEditingBankPartner(false);
    }
    setBankPartnerActionError('');
    setBankPartnerModalOpen(true);
  };

  const closeBankPartnerModal = () => {
    setBankPartnerModalOpen(false);
    setBankPartnerActionError('');
    setBankPartnerForm({
      ...initialBankPartnerFormState,
      sortorder: bankPartners.length + 1,
      status: 1
    });
  };

  const handleBankPartnerInputChange = (event) => {
    const { name, value } = event.target;
    setBankPartnerForm((prev) => ({
      ...prev,
      [name]: name === 'status' || name === 'sortorder' ? Number(value) : value
    }));
  };

  const submitBankPartnerForm = async (event) => {
    event.preventDefault();
    if (!bankPartnerForm.partner_name.trim()) {
      setBankPartnerActionError('Partner name is required.');
      return;
    }
    setBankPartnerActionLoading(true);
    setBankPartnerActionError('');
    try {
      const payload = {
        partner_name: bankPartnerForm.partner_name.trim(),
        prs_loan_comission: bankPartnerForm.prs_loan_comission || null,
        bus_loan_comission: bankPartnerForm.bus_loan_comission || null,
        link: bankPartnerForm.link || '',
        logo: bankPartnerForm.logo || null,
        status: typeof bankPartnerForm.status === 'number' ? bankPartnerForm.status : 1,
        sortorder: Number(bankPartnerForm.sortorder) || 0
      };

      const endpoint = isEditingBankPartner
        ? `${API_ENDPOINTS.BANK_PARTNERS}/${bankPartnerForm.id}`
        : API_ENDPOINTS.BANK_PARTNERS;
      const method = isEditingBankPartner ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Unable to save bank partner. Please try again.');
      }

      await loadBankPartners();
      setBankPartnerNotice({
        type: 'success',
        message: `Bank partner ${isEditingBankPartner ? 'updated' : 'created'} successfully.`
      });
      closeBankPartnerModal();
    } catch (error) {
      console.error('Error saving bank partner:', error);
      setBankPartnerActionError(error.message || 'Unexpected error occurred. Please try again.');
    } finally {
      setBankPartnerActionLoading(false);
    }
  };

  const openCityModal = (city = null) => {
    if (city) {
      setCityForm({
        id: city.id,
        city_name: city.city_name || '',
        state_id: city.state_id || '',
        status: typeof city.status === 'number' ? city.status : 1
      });
      setIsEditingCity(true);
    } else {
      setCityForm({
        ...initialCityFormState,
        status: 1
      });
      setIsEditingCity(false);
    }
    setCityActionError('');
    setCityModalOpen(true);
  };

  const closeCityModal = () => {
    setCityModalOpen(false);
    setCityActionError('');
    setCityForm({
      ...initialCityFormState,
      status: 1
    });
  };

  const handleCityInputChange = (event) => {
    const { name, value } = event.target;
    setCityForm((prev) => ({
      ...prev,
      [name]: name === 'status' || name === 'state_id' ? Number(value) : value
    }));
  };

  const submitCityForm = async (event) => {
    event.preventDefault();
    if (!cityForm.city_name.trim()) {
      setCityActionError('City name is required.');
      return;
    }
    if (!cityForm.state_id) {
      setCityActionError('Please select a state.');
      return;
    }
    setCityActionLoading(true);
    setCityActionError('');
    try {
      const payload = {
        city_name: cityForm.city_name.trim(),
        state_id: Number(cityForm.state_id),
        status: typeof cityForm.status === 'number' ? cityForm.status : 1
      };

      const endpoint = isEditingCity
        ? `${API_ENDPOINTS.CITIES}/${cityForm.id}`
        : API_ENDPOINTS.CITIES;
      const method = isEditingCity ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Unable to save city. Please try again.');
      }

      await loadCities();
      setCityNotice({
        type: 'success',
        message: `City ${isEditingCity ? 'updated' : 'created'} successfully.`
      });
      closeCityModal();
    } catch (error) {
      console.error('Error saving city:', error);
      const fallbackCity = {
        id: cityForm.id || Date.now(),
        city_name: cityForm.city_name.trim(),
        state_id: Number(cityForm.state_id),
        state_name: states.find((state) => state.id === Number(cityForm.state_id))?.state_name || 'N/A',
        status: typeof cityForm.status === 'number' ? cityForm.status : 1,
        created_date: new Date().toISOString().split('T')[0]
      };

      setCities((prevCities) => {
        if (isEditingCity) {
          return prevCities.map((city) => (city.id === fallbackCity.id ? fallbackCity : city));
        }
        return [...prevCities, fallbackCity];
      });

      setCityActionError(error.message || 'Unable to save city. Please ensure the backend is running and try again.');
    } finally {
      setCityActionLoading(false);
    }
  };

  const openStateModal = (state = null) => {
    if (state) {
      setStateForm({
        id: state.id,
        state_name: state.state_name || '',
        state_code: state.state_code || '',
        status: typeof state.status === 'number' ? state.status : 1,
        sortorder: state.sortorder ?? state.id ?? 0
      });
      setIsEditingState(true);
    } else {
      setStateForm({
        ...initialStateFormState,
        sortorder: states.length + 1,
        status: 1
      });
      setIsEditingState(false);
    }
    setStateActionError('');
    setStateModalOpen(true);
  };

  const closeStateModal = () => {
    setStateModalOpen(false);
    setStateActionError('');
    setStateForm({
      ...initialStateFormState,
      sortorder: states.length + 1,
      status: 1
    });
  };

  const handleStateInputChange = (event) => {
    const { name, value } = event.target;
    setStateForm((prev) => ({
      ...prev,
      [name]: name === 'status' || name === 'sortorder' ? Number(value) : value
    }));
  };

  const submitStateForm = async (event) => {
    event.preventDefault();
    if (!stateForm.state_name.trim()) {
      setStateActionError('State name is required.');
      return;
    }
    setStateActionLoading(true);
    setStateActionError('');
    try {
      const payload = {
        state_name: stateForm.state_name.trim(),
        state_code: stateForm.state_code.trim(),
        status: typeof stateForm.status === 'number' ? stateForm.status : 1,
        sortorder: Number(stateForm.sortorder) || 0
      };

      const endpoint = isEditingState
        ? `${API_ENDPOINTS.STATES}/${stateForm.id}`
        : API_ENDPOINTS.STATES;
      const method = isEditingState ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Unable to save state. Please try again.');
      }

      await loadStates();
      setStateNotice({
        type: 'success',
        message: `State ${isEditingState ? 'updated' : 'created'} successfully.`
      });
      closeStateModal();
    } catch (error) {
      console.error('Error saving state:', error);
      setStateActionError(error.message || 'Unable to save state. Please ensure the backend is running and try again.');
    } finally {
      setStateActionLoading(false);
    }
  };

  const openUserModal = (user = null) => {
    if (user) {
      setUserForm({
        id: user.id,
        fname: user.fname || '',
        mname: user.mname || '',
        lname: user.lname || '',
        gender: user.gender || '',
        email: user.email || '',
        contact_no: user.contact_no || '',
        user_type: user.user_type || '',
        user_role: user.user_role || '',
        status: typeof user.status === 'number' ? user.status : 1,
        created_by: user.created_by || 'Admin'
      });
      setIsEditingUser(true);
    } else {
      setUserForm(initialUserFormState);
      setIsEditingUser(false);
    }
    setUserActionError('');
    setUserModalOpen(true);
  };

  const closeUserModal = () => {
    setUserModalOpen(false);
    setUserActionError('');
    setUserForm(initialUserFormState);
  };

  const handleUserInputChange = (event) => {
    const { name, value } = event.target;
    setUserForm((prev) => ({
      ...prev,
      [name]: name === 'status' ? Number(value) : value
    }));
  };

  const submitUserForm = async (event) => {
    event.preventDefault();
    if (!userForm.fname.trim() || !userForm.lname.trim() || !userForm.email.trim()) {
      setUserActionError('First name, last name, and email are required.');
      return;
    }
    setUserActionLoading(true);
    setUserActionError('');
    try {
      const payload = {
        ...userForm,
        fname: userForm.fname.trim(),
        mname: userForm.mname.trim(),
        lname: userForm.lname.trim(),
        email: userForm.email.trim(),
        contact_no: userForm.contact_no.trim(),
        user_type: userForm.user_type,
        user_role: userForm.user_role,
        created_by: userForm.created_by || 'Admin'
      };

      const endpoint = isEditingUser
        ? `${API_ENDPOINTS.USERS}/${userForm.id}`
        : API_ENDPOINTS.USERS;
      const method = isEditingUser ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Unable to save user. Please try again.');
      }

      await loadUsers();
      setUserNotice({
        type: 'success',
        message: `User ${isEditingUser ? 'updated' : 'created'} successfully.`
      });
      closeUserModal();
    } catch (error) {
      console.error('Error saving user:', error);
      setUserActionError(error.message || 'Unable to save user. Please ensure the backend is running and try again.');
    } finally {
      setUserActionLoading(false);
    }
  };

  const openUserRoleModal = (role = null) => {
    if (role) {
      setUserRoleForm({
        id: role.id,
        role_name: role.role_name || '',
        status: typeof role.status === 'number' ? role.status : 1
      });
      setIsEditingUserRole(true);
    } else {
      setUserRoleForm({
        ...initialUserRoleFormState
      });
      setIsEditingUserRole(false);
    }
    setUserRoleActionError('');
    setUserRoleModalOpen(true);
  };

  const closeUserRoleModal = () => {
    setUserRoleModalOpen(false);
    setUserRoleActionError('');
    setUserRoleForm({
      ...initialUserRoleFormState
    });
  };

  const handleUserRoleInputChange = (event) => {
    const { name, value } = event.target;
    setUserRoleForm((prev) => ({
      ...prev,
      [name]: name === 'status' ? Number(value) : value
    }));
  };

  const submitUserRoleForm = async (event) => {
    event.preventDefault();
    if (!userRoleForm.role_name.trim()) {
      setUserRoleActionError('Role name is required.');
      return;
    }
    setUserRoleActionLoading(true);
    setUserRoleActionError('');
    try {
      const payload = {
        role_name: userRoleForm.role_name.trim(),
        status: typeof userRoleForm.status === 'number' ? userRoleForm.status : 1
      };

      const endpoint = isEditingUserRole
        ? `${API_ENDPOINTS.USER_ROLES}/${userRoleForm.id}`
        : API_ENDPOINTS.USER_ROLES;
      const method = isEditingUserRole ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Unable to save user role. Please try again.');
      }

      await loadUserRoles();
      setUserRoleNotice({
        type: 'success',
        message: `User role ${isEditingUserRole ? 'updated' : 'created'} successfully.`
      });
      closeUserRoleModal();
    } catch (error) {
      console.error('Error saving user role:', error);
      setUserRoleActionError(error.message || 'Unable to save user role. Please ensure the backend is running and try again.');
    } finally {
      setUserRoleActionLoading(false);
    }
  };

  const openUserTypeModal = (type = null) => {
    if (type) {
      setUserTypeForm({
        id: type.id,
        type_name: type.type_name || '',
        status: typeof type.status === 'number' ? type.status : 1
      });
      setIsEditingUserType(true);
    } else {
      setUserTypeForm({
        ...initialUserTypeFormState
      });
      setIsEditingUserType(false);
    }
    setUserTypeActionError('');
    setUserTypeModalOpen(true);
  };

  const closeUserTypeModal = () => {
    setUserTypeModalOpen(false);
    setUserTypeActionError('');
    setUserTypeForm({
      ...initialUserTypeFormState
    });
  };

  const handleUserTypeInputChange = (event) => {
    const { name, value } = event.target;
    setUserTypeForm((prev) => ({
      ...prev,
      [name]: name === 'status' ? Number(value) : value
    }));
  };

  const submitUserTypeForm = async (event) => {
    event.preventDefault();
    if (!userTypeForm.type_name.trim()) {
      setUserTypeActionError('Type name is required.');
      return;
    }
    setUserTypeActionLoading(true);
    setUserTypeActionError('');
    try {
      const payload = {
        type_name: userTypeForm.type_name.trim(),
        status: typeof userTypeForm.status === 'number' ? userTypeForm.status : 1
      };

      const endpoint = isEditingUserType
        ? `${API_ENDPOINTS.USER_TYPES}/${userTypeForm.id}`
        : API_ENDPOINTS.USER_TYPES;
      const method = isEditingUserType ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Unable to save user type. Please try again.');
      }

      await loadUserTypes();
      setUserTypeNotice({
        type: 'success',
        message: `User type ${isEditingUserType ? 'updated' : 'created'} successfully.`
      });
      closeUserTypeModal();
    } catch (error) {
      console.error('Error saving user type:', error);
      setUserTypeActionError(error.message || 'Unable to save user type. Please ensure the backend is running and try again.');
    } finally {
      setUserTypeActionLoading(false);
    }
  };

  const handleDeleteBankPartner = async (id) => {
    const partner = bankPartners.find((item) => item.id === id);
    try {
      const confirmed = window.confirm('Are you sure you want to delete this bank partner?');
      if (!confirmed) {
        return;
      }

      const response = await fetch(`${API_ENDPOINTS.BANK_PARTNERS}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to delete bank partner');
      }

      await loadBankPartners();
      setBankPartnerNotice({
        type: 'success',
        message: `${partner?.partner_name || 'Bank partner'} deleted successfully.`
      });
    } catch (error) {
      console.error('Error deleting bank partner:', error);
      setBankPartnerNotice({
        type: 'danger',
        message: error.message || 'Unable to delete bank partner. Please try again.'
      });
    }
  };

  const loadUsers = async () => {
    try {
      console.log('Loading users from:', API_ENDPOINTS.USERS);
      const response = await fetch(API_ENDPOINTS.USERS);
      const data = await response.json();
      console.log('Users data:', data);
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
      // Fallback data
      setUsers([
        { id: 1, full_name: 'John Doe', fname: 'John', lname: 'Doe', gender: 'Male', email: 'john@example.com', contact_no: '9876543210', user_type: 'Customer', user_role: 'User', created_by: 'Admin', status: 1, created_date: '2024-01-15' },
        { id: 2, full_name: 'Jane Smith', fname: 'Jane', lname: 'Smith', gender: 'Female', email: 'jane@example.com', contact_no: '9876543211', user_type: 'Agent', user_role: 'Manager', created_by: 'Admin', status: 1, created_date: '2024-01-20' },
        { id: 3, full_name: 'Mike Johnson', fname: 'Mike', lname: 'Johnson', gender: 'Male', email: 'mike@example.com', contact_no: '9876543212', user_type: 'Customer', user_role: 'User', created_by: 'Admin', status: 0, created_date: '2024-02-01' }
      ]);
    }
  };

  const loadUserRoles = async () => {
    try {
      console.log('Loading user roles from:', API_ENDPOINTS.USER_ROLES);
      const response = await fetch(API_ENDPOINTS.USER_ROLES);
      const data = await response.json();
      console.log('User roles data:', data);
      setUserRoles(data);
    } catch (error) {
      console.error('Error loading user roles:', error);
      // Fallback data
      setUserRoles([
        { id: 1, role_name: 'Admin', description: 'Full system access', status: 1, created_date: '2024-01-01' },
        { id: 2, role_name: 'Manager', description: 'Management access', status: 1, created_date: '2024-01-01' },
        { id: 3, role_name: 'User', description: 'Basic user access', status: 1, created_date: '2024-01-01' },
        { id: 4, role_name: 'Agent', description: 'Agent access', status: 1, created_date: '2024-01-01' }
      ]);
    }
  };

  const loadUserTypes = async () => {
    try {
      console.log('Loading user types from:', API_ENDPOINTS.USER_TYPES);
      const response = await fetch(API_ENDPOINTS.USER_TYPES);
      const data = await response.json();
      console.log('User types data:', data);
      setUserTypes(data);
    } catch (error) {
      console.error('Error loading user types:', error);
      // Fallback data
      setUserTypes([
        { id: 1, type_name: 'Customer', description: 'Regular customer', status: 1, created_date: '2024-01-01' },
        { id: 2, type_name: 'Agent', description: 'Business agent', status: 1, created_date: '2024-01-01' },
        { id: 3, type_name: 'Partner', description: 'Business partner', status: 1, created_date: '2024-01-01' },
        { id: 4, type_name: 'Admin', description: 'System administrator', status: 1, created_date: '2024-01-01' }
      ]);
    }
  };

  const loadCities = async () => {
    try {
      console.log('Loading cities from:', API_ENDPOINTS.CITIES);
      const response = await fetch(API_ENDPOINTS.CITIES);
      const data = await response.json();
      console.log('Cities data:', data);
      setCities(data);
    } catch (error) {
      console.error('Error loading cities:', error);
      // Fallback data
      setCities([
        { id: 1, city_name: 'Mumbai', state_name: 'Maharashtra', state_id: 1, status: 1, created_date: '2024-01-01' },
        { id: 2, city_name: 'Delhi', state_name: 'Delhi', state_id: 2, status: 1, created_date: '2024-01-01' },
        { id: 3, city_name: 'Bangalore', state_name: 'Karnataka', state_id: 3, status: 1, created_date: '2024-01-01' },
        { id: 4, city_name: 'Chennai', state_name: 'Tamil Nadu', state_id: 4, status: 1, created_date: '2024-01-01' },
        { id: 5, city_name: 'Kolkata', state_name: 'West Bengal', state_id: 5, status: 1, created_date: '2024-01-01' }
      ]);
    }
  };

  const loadStates = async () => {
    try {
      console.log('Loading states from:', API_ENDPOINTS.STATES);
      const response = await fetch(API_ENDPOINTS.STATES);
      const data = await response.json();
      console.log('States data:', data);
      setStates(data);
    } catch (error) {
      console.error('Error loading states:', error);
      // Fallback data
      setStates([
        { id: 1, state_name: 'Maharashtra', state_code: 'MH', status: 1, sortorder: 1, created_date: '2024-01-01' },
        { id: 2, state_name: 'Delhi', state_code: 'DL', status: 1, sortorder: 2, created_date: '2024-01-01' },
        { id: 3, state_name: 'Karnataka', state_code: 'KA', status: 1, sortorder: 3, created_date: '2024-01-01' },
        { id: 4, state_name: 'Tamil Nadu', state_code: 'TN', status: 1, sortorder: 4, created_date: '2024-01-01' },
        { id: 5, state_name: 'West Bengal', state_code: 'WB', status: 1, sortorder: 5, created_date: '2024-01-01' }
      ]);
    }
  };

  const loadCmsPages = async () => {
    try {
      // Fallback CMS data since we don't have a CMS API endpoint yet
      setCmsPages([
        { id: 1, title: 'Home Page', slug: 'home', status: 'Published', updated_at: '2024-01-15' },
        { id: 2, title: 'About Us', slug: 'about', status: 'Published', updated_at: '2024-01-20' },
        { id: 3, title: 'Contact', slug: 'contact', status: 'Draft', updated_at: '2024-02-01' },
        { id: 4, title: 'Privacy Policy', slug: 'privacy', status: 'Published', updated_at: '2024-02-05' },
        { id: 5, title: 'Terms & Conditions', slug: 'terms', status: 'Published', updated_at: '2024-02-10' }
      ]);
    } catch (error) {
      console.error('Error loading CMS pages:', error);
    }
  };

  const loadAgentRequests = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.AGENT_REQUESTS);
      if (!response.ok) {
        if (response.status === 404) {
          console.warn('Agent requests endpoint not found. Make sure backend server is running and restarted.');
          setAgentRequests([]);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setAgentRequests(data);
    } catch (error) {
      console.error('Error loading agent requests:', error);
      setAgentRequests([]);
    }
  };

  const handleUpdateAgentRequestStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_ENDPOINTS.AGENT_REQUESTS}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to update status');
      }

      await loadAgentRequests();
    } catch (error) {
      console.error('Error updating agent request status:', error);
      window.alert('Unable to update status. Please try again.');
    }
  };

  const loadLoanApplications = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.LOAN_APPLICATIONS);
      if (!response.ok) {
        if (response.status === 404) {
          console.warn('Loan applications endpoint not found. Make sure backend server is running and restarted.');
          setLoanApplications([]);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setLoanApplications(data);
    } catch (error) {
      console.error('Error loading loan applications:', error);
      setLoanApplications([]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleViewCmsPage = (slug) => {
    // Map slugs to frontend routes
    const routeMap = {
      'home': '/',
      'about': '/about',
      'contact': '/contact',
      'privacy': '/privacy',
      'terms': '/terms'
    };
    
    const route = routeMap[slug] || `/${slug}`;
    window.open(route, '_blank');
  };

  const closeMobileSidebar = () => setIsSidebarDrawerOpen(false);

  const handleMenuClick = (view, event) => {
    if (event) {
      event.preventDefault();
    }
    setCurrentView(view);
    if (isMobileView) {
      closeMobileSidebar();
    }
  };

  const toggleSubmenu = (submenuName, event) => {
    if (event) {
      event.preventDefault();
    }
    
    // Toggle the submenu state
    if (activeSubmenu === submenuName) {
      setActiveSubmenu('');
    } else {
      setActiveSubmenu(submenuName);
    }
  };

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch(currentView) {
      case 'bank-partners':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Manage Partner Listings</h3>
                  <div className="card-tools">
                    <button
                      type="button"
                      className="btn btn-success mr-2"
                      onClick={() => openBankPartnerModal()}
                    >
                      <i className="fas fa-plus"></i>&nbsp;Add New
                    </button>
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {bankPartnerNotice && (
                    <div className={`alert alert-${bankPartnerNotice.type === 'success' ? 'success' : bankPartnerNotice.type === 'danger' ? 'danger' : 'info'} mb-3`}>
                      {bankPartnerNotice.message}
                    </div>
                  )}
                  {loading ? (
                    <div className="text-center py-4">
                      <div className="spinner-border text-primary" role="status">
                        <span className="sr-only">Loading...</span>
                      </div>
                      <p className="mt-2">Loading bank partners...</p>
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-bordered table-striped">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Partner Name</th>
                            <th>Logo</th>
                            <th>Personal Loan Commission</th>
                            <th>Business Loan Commission</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bankPartners.length > 0 ? bankPartners.map((partner) => (
                            <tr key={partner.id}>
                              <td>{partner.id}</td>
                              <td>{partner.partner_name}</td>
                              <td>
                                <img 
                                  src={`/static/images/${partner.logo}`} 
                                  alt={partner.partner_name} 
                                  style={{width: '50px', height: '30px', objectFit: 'contain'}}
                                  onError={(e) => {
                                    e.target.src = '/static/img/noimage.jpg';
                                  }}
                                />
                              </td>
                              <td>{partner.prs_loan_comission || 'N/A'}</td>
                              <td>{partner.bus_loan_comission || 'N/A'}</td>
                              <td>
                                <span className="badge badge-success">Active</span>
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-primary mr-1"
                                  onClick={() => openBankPartnerModal(partner)}
                                  disabled={bankPartnerActionLoading}
                                >
                                  <i className="fas fa-edit"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleDeleteBankPartner(partner.id)}
                                  disabled={bankPartnerActionLoading}
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan="7" className="text-center">
                                <div className="alert alert-info mb-0">
                                  <i className="fas fa-info-circle"></i> No bank partners found.
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Users Manager - List</h3>
                  <div className="card-tools">
                    <button
                      type="button"
                      className="btn btn-success mr-2"
                      onClick={() => openUserModal()}
                    >
                      <i className="fas fa-plus"></i>&nbsp;Add New
                    </button>
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {userNotice && (
                    <div className={`alert alert-${userNotice.type === 'success' ? 'success' : userNotice.type === 'danger' ? 'danger' : 'info'} mb-3`}>
                      {userNotice.message}
                    </div>
                  )}
                  {userActionError && (
                    <div className="alert alert-danger mb-3">
                      {userActionError}
                    </div>
                  )}
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>
                            <div className="icheck-danger d-inline">
                              <input type="checkbox" id="checkboxDangerAll" />
                              <label htmlFor="checkboxDangerAll"></label>
                            </div>
                          </th>
                          <th><strong>Name</strong></th>
                          <th><strong>Gender</strong></th>
                          <th><strong>Email</strong></th>
                          <th><strong>Phone</strong></th>
                          <th><strong>User Type</strong></th>
                          <th><strong>User Role</strong></th>
                          <th><strong>Created By</strong></th>
                          <th><strong>Status</strong></th>
                          <th><strong>Action</strong></th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user.id}>
                            <td>
                              <div className="icheck-danger d-inline">
                                <input type="checkbox" id={`checkboxDanger${user.id}`} value={user.id} />
                                <label htmlFor={`checkboxDanger${user.id}`}></label>
                              </div>
                            </td>
                            <td>{user.full_name}</td>
                            <td>{user.gender}</td>
                            <td>{user.email}</td>
                            <td>{user.contact_no}</td>
                            <td>{user.user_type}</td>
                            <td>{user.user_role}</td>
                            <td>{user.created_by}</td>
                            <td>
                              <span className={`badge ${user.status === 1 ? 'badge-success' : 'badge-danger'}`}>
                                {user.status === 1 ? 'Active' : 'Block'}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-info btn-sm"
                                onClick={() => openUserModal(user)}
                                disabled={userActionLoading}
                              >
                                <i className="fas fa-pencil-alt"></i>&nbsp;Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="row pt-lg-0">
                    <div className="col-md-12 py-2">
                      <button type="button" className="btn btn-danger btn-sm mr-2">
                        <i className="fas fa-trash"></i>&nbsp; Delete
                      </button>
                      <button type="button" className="btn btn-primary btn-sm">
                        <i className="fas fa-dot-circle"></i>&nbsp; Revert Status
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'user-role':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">User Roles</h3>
                  <div className="card-tools">
                    <button
                      type="button"
                      className="btn btn-success mr-2"
                      onClick={() => openUserRoleModal()}
                    >
                      <i className="fas fa-plus"></i>&nbsp;Add New
                    </button>
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {userRoleNotice && (
                    <div className={`alert alert-${userRoleNotice.type === 'success' ? 'success' : userRoleNotice.type === 'danger' ? 'danger' : 'info'} mb-3`}>
                      {userRoleNotice.message}
                    </div>
                  )}
                  {userRoleActionError && (
                    <div className="alert alert-danger mb-3">
                      {userRoleActionError}
                    </div>
                  )}
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>
                            <div className="icheck-danger d-inline">
                              <input type="checkbox" id="checkboxDangerAllRoles" />
                              <label htmlFor="checkboxDangerAllRoles"></label>
                            </div>
                          </th>
                          <th><strong>Role Name</strong></th>
                          <th><strong>Status</strong></th>
                          <th><strong>Action</strong></th>
                        </tr>
                      </thead>
                      <tbody>
                        {userRoles.map((role) => (
                          <tr key={role.id}>
                            <td>
                              <div className="icheck-danger d-inline">
                                <input type="checkbox" id={`checkboxDangerRole${role.id}`} value={role.id} />
                                <label htmlFor={`checkboxDangerRole${role.id}`}></label>
                              </div>
                            </td>
                            <td>{role.role_name}</td>
                            <td>
                              <span className={`badge ${role.status === 1 ? 'badge-success' : 'badge-danger'}`}>
                                {role.status === 1 ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-info btn-sm"
                                onClick={() => openUserRoleModal(role)}
                                disabled={userRoleActionLoading}
                              >
                                <i className="fas fa-pencil-alt"></i>&nbsp;Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'user-type':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">User Types</h3>
                  <div className="card-tools">
                    <button
                      type="button"
                      className="btn btn-success mr-2"
                      onClick={() => openUserTypeModal()}
                    >
                      <i className="fas fa-plus"></i>&nbsp;Add New
                    </button>
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {userTypeNotice && (
                    <div className={`alert alert-${userTypeNotice.type === 'success' ? 'success' : userTypeNotice.type === 'danger' ? 'danger' : 'info'} mb-3`}>
                      {userTypeNotice.message}
                    </div>
                  )}
                  {userTypeActionError && (
                    <div className="alert alert-danger mb-3">
                      {userTypeActionError}
                    </div>
                  )}
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>
                            <div className="icheck-danger d-inline">
                              <input type="checkbox" id="checkboxDangerAllTypes" />
                              <label htmlFor="checkboxDangerAllTypes"></label>
                            </div>
                          </th>
                          <th><strong>Type Name</strong></th>
                          <th><strong>Status</strong></th>
                          <th><strong>Action</strong></th>
                        </tr>
                      </thead>
                      <tbody>
                        {userTypes.map((type) => (
                          <tr key={type.id}>
                            <td>
                              <div className="icheck-danger d-inline">
                                <input type="checkbox" id={`checkboxDangerType${type.id}`} value={type.id} />
                                <label htmlFor={`checkboxDangerType${type.id}`}></label>
                              </div>
                            </td>
                            <td>{type.type_name}</td>
                            <td>
                              <span className={`badge ${type.status === 1 ? 'badge-success' : 'badge-danger'}`}>
                                {type.status === 1 ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-info btn-sm"
                                onClick={() => openUserTypeModal(type)}
                                disabled={userTypeActionLoading}
                              >
                                <i className="fas fa-pencil-alt"></i>&nbsp;Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'agent-requests':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Agent Requests</h3>
                  <div className="card-tools">
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Contact</th>
                          <th>Email</th>
                          <th>PAN No</th>
                          <th>State</th>
                          <th>City</th>
                          <th>Pin Code</th>
                          <th>Message</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {agentRequests.length > 0 ? agentRequests.map((request) => (
                          <tr key={request.id}>
                            <td>{request.id}</td>
                            <td>{request.name}</td>
                            <td>{request.contact_no}</td>
                            <td>{request.email_id}</td>
                            <td>{request.pan_no}</td>
                            <td>{request.state_name || 'N/A'}</td>
                            <td>{request.city_name || 'N/A'}</td>
                            <td>{request.pin_code}</td>
                            <td>{request.message ? (request.message.length > 50 ? request.message.substring(0, 50) + '...' : request.message) : '-'}</td>
                            <td>
                              <span className={`badge ${request.status === 1 ? 'badge-success' : 'badge-warning'}`}>
                                {request.status === 1 ? 'Approved' : 'Pending'}
                              </span>
                            </td>
                            <td>{request.entery_date ? new Date(request.entery_date).toLocaleDateString() : '-'}</td>
                            <td>
                              <button
                                type="button"
                                className={`btn btn-sm ${request.status === 1 ? 'btn-warning' : 'btn-success'} mr-1`}
                                onClick={() => handleUpdateAgentRequestStatus(request.id, request.status === 1 ? 0 : 1)}
                                title={request.status === 1 ? 'Mark as Pending' : 'Approve'}
                              >
                                <i className={`fas ${request.status === 1 ? 'fa-undo' : 'fa-check'}`}></i>
                              </button>
                            </td>
                          </tr>
                        )) : (
                          <tr>
                            <td colSpan="12" className="text-center">
                              <div className="alert alert-info mb-0">
                                <i className="fas fa-info-circle"></i> No agent requests found.
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'loan-applications':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Loan Applications</h3>
                  <div className="card-tools">
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Loan Type</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Mobile</th>
                          <th>PAN No</th>
                          <th>Aadhar No</th>
                          <th>DOB</th>
                          <th>Gender</th>
                          <th>Monthly Income</th>
                          <th>Loan Amount</th>
                          <th>State</th>
                          <th>City</th>
                          <th>Pin Code</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {loanApplications.length > 0 ? loanApplications.map((application) => (
                          <tr key={application.id}>
                            <td>{application.id}</td>
                            <td>
                              <span className="badge badge-info">
                                {application.loan_type === 'personal' ? 'Personal' : application.loan_type === 'business' ? 'Business' : application.loan_type}
                              </span>
                            </td>
                            <td>{application.name}</td>
                            <td>{application.email}</td>
                            <td>{application.mobile}</td>
                            <td>{application.pan_no || '-'}</td>
                            <td>{application.aadhar_no || '-'}</td>
                            <td>{application.dob ? new Date(application.dob).toLocaleDateString() : '-'}</td>
                            <td>{application.gender || '-'}</td>
                            <td>{application.monthly_income ? `₹${application.monthly_income}` : '-'}</td>
                            <td>{application.loan_amount ? `₹${application.loan_amount}` : '-'}</td>
                            <td>{application.state_name || 'N/A'}</td>
                            <td>{application.city_name || 'N/A'}</td>
                            <td>{application.pin_code || '-'}</td>
                            <td>{application.application_date ? new Date(application.application_date).toLocaleDateString() : '-'}</td>
                          </tr>
                        )) : (
                          <tr>
                            <td colSpan="15" className="text-center">
                              <div className="alert alert-info mb-0">
                                <i className="fas fa-info-circle"></i> No loan applications found.
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'cms':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">CMS Pages Management</h3>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Title</th>
                          <th>Slug</th>
                          <th>Status</th>
                          <th>Last Updated</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cmsPages.map((page) => (
                          <tr key={page.id}>
                            <td>{page.id}</td>
                            <td>{page.title}</td>
                            <td><code>{page.slug}</code></td>
                            <td>
                              <span className={`badge ${page.status === 'Published' ? 'badge-success' : 'badge-warning'}`}>
                                {page.status}
                              </span>
                            </td>
                            <td>{page.updated_at}</td>
                            <td>
                              <button 
                                className="btn btn-sm btn-info mr-1"
                                onClick={() => handleViewCmsPage(page.slug)}
                                title="View page in frontend"
                              >
                                <i className="fas fa-eye"></i>&nbsp;View
                              </button>
                              <button 
                                className="btn btn-sm btn-danger"
                                onClick={() => {
                                  if (window.confirm(`Are you sure you want to delete "${page.title}"?`)) {
                                    window.alert('Delete functionality coming soon.');
                                  }
                                }}
                                title="Delete page"
                              >
                                <i className="fas fa-trash"></i>&nbsp;Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'configuration':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">System Configuration</h3>
                </div>
                <div className="card-body">
                  <form>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Site Title</label>
                          <input type="text" className="form-control" defaultValue="Financial Services" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Site Email</label>
                          <input type="email" className="form-control" defaultValue="admin@financialservice.com" />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Phone Number</label>
                          <input type="text" className="form-control" defaultValue="+91 9876543210" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Address</label>
                          <textarea className="form-control" rows="3" defaultValue="123 Business Street, Financial District, Mumbai, India"></textarea>
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <button type="submit" className="btn btn-primary">
                        <i className="fas fa-save"></i> Save Configuration
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        );

      case 'change-password':
        return (
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Change Password</h3>
                </div>
                <div className="card-body">
                  <form>
                    <div className="form-group">
                      <label>Current Password</label>
                      <input type="password" className="form-control" placeholder="Enter current password" />
                    </div>
                    <div className="form-group">
                      <label>New Password</label>
                      <input type="password" className="form-control" placeholder="Enter new password" />
                    </div>
                    <div className="form-group">
                      <label>Confirm New Password</label>
                      <input type="password" className="form-control" placeholder="Confirm new password" />
                    </div>
                    <div className="form-group">
                      <button type="submit" className="btn btn-primary">
                        <i className="fas fa-key"></i> Change Password
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        );

      case 'city':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Manage Cities</h3>
                  <div className="card-tools">
                    <button
                      type="button"
                      className="btn btn-success mr-2"
                      onClick={() => openCityModal()}
                    >
                      <i className="fas fa-plus"></i>&nbsp;Add New
                    </button>
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {cityNotice && (
                    <div className={`alert alert-${cityNotice.type === 'success' ? 'success' : cityNotice.type === 'danger' ? 'danger' : 'info'} mb-3`}>
                      {cityNotice.message}
                    </div>
                  )}
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>
                            <div className="icheck-danger d-inline">
                              <input type="checkbox" id="checkboxDangerAllCities" />
                              <label htmlFor="checkboxDangerAllCities"></label>
                            </div>
                          </th>
                          <th><strong>City Name</strong></th>
                          <th><strong>State Name</strong></th>
                          <th><strong>Status</strong></th>
                          <th><strong>Created Date</strong></th>
                          <th><strong>Action</strong></th>
                        </tr>
                      </thead>
                      <tbody>
                        {cities.map((city) => (
                          <tr key={city.id}>
                            <td>
                              <div className="icheck-danger d-inline">
                                <input type="checkbox" id={`checkboxDangerCity${city.id}`} value={city.id} />
                                <label htmlFor={`checkboxDangerCity${city.id}`}></label>
                              </div>
                            </td>
                            <td>{city.city_name}</td>
                            <td>{city.state_name}</td>
                            <td>
                              <span className={`badge ${city.status === 1 ? 'badge-success' : 'badge-danger'}`}>
                                {city.status === 1 ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td>{city.created_date}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-info btn-sm"
                                onClick={() => openCityModal(city)}
                                disabled={cityActionLoading}
                              >
                                <i className="fas fa-pencil-alt"></i>&nbsp;Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'state':
        return (
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Manage States</h3>
                  <div className="card-tools">
                    <button
                      type="button"
                      className="btn btn-success mr-2"
                      onClick={() => openStateModal()}
                    >
                      <i className="fas fa-plus"></i>&nbsp;Add New
                    </button>
                    <button type="button" className="btn btn-tool" data-card-widget="collapse" title="Collapse">
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {stateNotice && (
                    <div className={`alert alert-${stateNotice.type === 'success' ? 'success' : stateNotice.type === 'danger' ? 'danger' : 'info'} mb-3`}>
                      {stateNotice.message}
                    </div>
                  )}
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>
                            <div className="icheck-danger d-inline">
                              <input type="checkbox" id="checkboxDangerAllStates" />
                              <label htmlFor="checkboxDangerAllStates"></label>
                            </div>
                          </th>
                          <th><strong>State Name</strong></th>
                          <th><strong>State Code</strong></th>
                          <th><strong>Sort Order</strong></th>
                          <th><strong>Status</strong></th>
                          <th><strong>Created Date</strong></th>
                          <th><strong>Action</strong></th>
                        </tr>
                      </thead>
                      <tbody>
                        {states.map((state) => (
                          <tr key={state.id}>
                            <td>
                              <div className="icheck-danger d-inline">
                                <input type="checkbox" id={`checkboxDangerState${state.id}`} value={state.id} />
                                <label htmlFor={`checkboxDangerState${state.id}`}></label>
                              </div>
                            </td>
                            <td>{state.state_name}</td>
                            <td>{state.state_code}</td>
                            <td>{state.sortorder}</td>
                            <td>
                              <span className={`badge ${state.status === 1 ? 'badge-success' : 'badge-danger'}`}>
                                {state.status === 1 ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td>{state.created_date}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-info btn-sm"
                                onClick={() => openStateModal(state)}
                                disabled={stateActionLoading}
                              >
                                <i className="fas fa-pencil-alt"></i>&nbsp;Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'user-role':
      case 'user-type':
      case 'tracking-code':
        return (
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">{currentView.charAt(0).toUpperCase() + currentView.slice(1).replace('-', ' ')} Management</h3>
                </div>
                <div className="card-body">
                  <p>This section is under development.</p>
                  <p>Current view: <strong>{currentView}</strong></p>
                  <div className="alert alert-info">
                    <i className="fas fa-info-circle"></i> This functionality will be implemented soon.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Welcome to Admin Dashboard</h3>
                </div>
                <div className="card-body">
                  <p>Welcome back, <strong>{user.name || user.username}</strong>!</p>
                  <p>This is your admin dashboard where you can manage:</p>
                  <ul>
                    <li>Bank Partners ({bankPartners.length} active)</li>
                    <li>User Management</li>
                    <li>CMS Content</li>
                    <li>System Settings</li>
                  </ul>
                  
                  <div className="row mt-4">
                    <div className="col-lg-3 col-6">
                      <div className="small-box bg-info">
                        <div className="inner">
                          <h3>{bankPartners.length}</h3>
                          <p>Bank Partners</p>
                        </div>
                        <div className="icon">
                          <i className="fas fa-university"></i>
                        </div>
                        <a href="#" className="small-box-footer" onClick={(e) => handleMenuClick('bank-partners', e)}>
                          More info <i className="fas fa-arrow-circle-right"></i>
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="small-box bg-success">
                        <div className="inner">
                          <h3>53</h3>
                          <p>Loan Applications</p>
                        </div>
                        <div className="icon">
                          <i className="fas fa-file-alt"></i>
                        </div>
                        <a href="#" className="small-box-footer" onClick={(e) => handleMenuClick('loan-applications', e)}>
                          More info <i className="fas fa-arrow-circle-right"></i>
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="small-box bg-warning">
                        <div className="inner">
                          <h3>44</h3>
                          <p>User Registrations</p>
                        </div>
                        <div className="icon">
                          <i className="fas fa-user-plus"></i>
                        </div>
                        <a href="#" className="small-box-footer" onClick={(e) => handleMenuClick('users', e)}>
                          More info <i className="fas fa-arrow-circle-right"></i>
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="small-box bg-danger">
                        <div className="inner">
                          <h3>65</h3>
                          <p>Agent Requests</p>
                        </div>
                        <div className="icon">
                          <i className="fas fa-user-tie"></i>
                        </div>
                        <a href="#" className="small-box-footer" onClick={(e) => handleMenuClick('agent-requests', e)}>
                          More info <i className="fas fa-arrow-circle-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const handleSidebarToggle = () => {
    if (isMobileView) {
      setIsSidebarDrawerOpen(prev => !prev);
    } else {
      setIsDesktopSidebarCollapsed(prev => !prev);
    }
  };

  const wrapperClassNames = [
    'admin-dashboard',
    isDesktopSidebarCollapsed ? 'sidebar-collapsed' : 'sidebar-expanded'
  ];

  if (isMobileView && isSidebarDrawerOpen) {
    wrapperClassNames.push('drawer-open');
  }

  const sidebarClassNames = [
    'main-sidebar',
    'sidebar-dark-primary',
    'elevation-4',
    isMobileView ? 'mobile-sidebar' : 'desktop-sidebar'
  ];

  if (isMobileView) {
    sidebarClassNames.push(isSidebarDrawerOpen ? 'drawer-open' : 'drawer-closed');
  } else {
    sidebarClassNames.push(isDesktopSidebarCollapsed ? 'collapsed' : 'expanded');
  }

  return (
    <div className={wrapperClassNames.join(' ')}>
      <div className="wrapper">
      {/* Main Sidebar Container */}
      <aside className={sidebarClassNames.join(' ')}>
        {/* Brand Logo with Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <button 
            className="btn btn-link text-white"
            onClick={handleSidebarToggle}
            style={{ border: 'none', background: 'none', padding: '0.5rem', fontSize: '1.25rem' }}
            title="Toggle Sidebar"
          >
            <i className="fas fa-bars"></i>
          </button>
          <button 
            className="brand-link btn btn-link text-decoration-none" 
            onClick={(e) => handleMenuClick('dashboard', e)}
            style={{ border: 'none', background: 'none', flex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <img src="/static/img/innerlogo.png" alt="AdminLTE Logo" className="brand-image img-circle elevation-3" style={{opacity: 0.8}} />
            <span className="brand-text font-weight-light">
              ADMIN <span style={{color: '#ff7000'}}>PANEL</span>
            </span>
          </button>
          <button 
            className="btn btn-link text-white"
            onClick={handleLogout}
            style={{ border: 'none', background: 'none', padding: '0.5rem', fontSize: '1.25rem' }}
            title="Logout"
          >
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          {/* Sidebar Menu */}
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
              
              {/* Dashboard */}
              <li className="nav-item">
                <button 
                  className={`nav-link btn btn-link text-decoration-none w-100 text-left ${currentView === 'dashboard' ? 'active' : ''}`}
                  onClick={(e) => handleMenuClick('dashboard', e)}
                  style={{ border: 'none', background: 'none' }}
                >
                  <i className="nav-icon fas fa-tachometer-alt"></i>
                  <p>Dashboard</p>
                </button>
              </li>

              {/* Masters */}
              <li className={`nav-item ${activeSubmenu === 'masters' ? 'menu-open' : ''}`}>
                <a href="#" className="nav-link" onClick={(e) => toggleSubmenu('masters', e)}>
                  <i className="nav-icon fas fa-th"></i>
                  <p>
                    Masters
                    <i className="right fas fa-angle-left"></i>
                  </p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'bank-partners' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('bank-partners', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Bank Partners</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'city' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('city', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>City</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'state' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('state', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>State</p>
                    </a>
                  </li>
                </ul>
              </li>

              {/* Users */}
              <li className={`nav-item ${activeSubmenu === 'users' ? 'menu-open' : ''}`}>
                <a href="#" className="nav-link" onClick={(e) => toggleSubmenu('users', e)}>
                  <i className="nav-icon fas fa-users"></i>
                  <p>
                    Users
                    <i className="right fas fa-angle-left"></i>
                  </p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'users' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('users', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Users List</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'user-role' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('user-role', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Users Role</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'user-type' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('user-type', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Users Type</p>
                    </a>
                  </li>
                </ul>
              </li>

              {/* Loan Applications */}
              <li className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${currentView === 'loan-applications' ? 'active' : ''}`}
                  onClick={(e) => handleMenuClick('loan-applications', e)}
                >
                  <i className="nav-icon fas fa-file-alt"></i>
                  <p>Loan Applications</p>
                </a>
              </li>

              {/* Agent Requests */}
              <li className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${currentView === 'agent-requests' ? 'active' : ''}`}
                  onClick={(e) => handleMenuClick('agent-requests', e)}
                >
                  <i className="nav-icon fas fa-user-tie"></i>
                  <p>Agent Requests</p>
                </a>
              </li>

              {/* CMS */}
              <li className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${currentView === 'cms' ? 'active' : ''}`}
                  onClick={(e) => handleMenuClick('cms', e)}
                >
                  <i className="nav-icon fas fa-laptop-code"></i>
                  <p>CMS</p>
                </a>
              </li>

              {/* Settings */}
              <li className={`nav-item ${activeSubmenu === 'settings' ? 'menu-open' : ''}`}>
                <a href="#" className="nav-link" onClick={(e) => toggleSubmenu('settings', e)}>
                  <i className="nav-icon fas fa-cog"></i>
                  <p>
                    Settings
                    <i className="right fas fa-angle-left"></i>
                  </p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'configuration' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('configuration', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Configuration</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'tracking-code' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('tracking-code', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Tracking Code</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a 
                      href="#" 
                      className={`nav-link ${currentView === 'change-password' ? 'active' : ''}`}
                      onClick={(e) => handleMenuClick('change-password', e)}
                    >
                      <i className="far fa-circle nav-icon"></i>
                      <p>Change Password</p>
                    </a>
                  </li>
                </ul>
              </li>

            </ul>
          </nav>
        </div>
      </aside>

      {/* Content Wrapper */}
      <div className="content-wrapper">
        {/* Content Header */}
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-12">
                <h1 className="m-0">
                  {currentView === 'dashboard' && 'Dashboard'}
                  {currentView === 'bank-partners' && 'Bank Partners Manager - List'}
                  {currentView === 'users' && 'Users Manager - List'}
                  {currentView === 'user-role' && 'User Role Manager - List'}
                  {currentView === 'user-type' && 'User Type Manager - List'}
                  {currentView === 'city' && 'City Manager - List'}
                  {currentView === 'state' && 'State Manager - List'}
                  {currentView === 'loan-applications' && 'Loan Applications'}
                  {currentView === 'agent-requests' && 'Agent Requests'}
                  {currentView === 'cms' && 'CMS Pages Manager - List'}
                  {currentView === 'configuration' && 'System Configuration'}
                  {currentView === 'change-password' && 'Change Password'}
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="content">
          <div className="container-fluid">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <footer className="main-footer">
        <strong>Copyright &copy; 2024 <a href="#">Financial Service</a>.</strong>
        All rights reserved.
        <div className="float-right d-none d-sm-inline-block">
          <b>Version</b> 1.0.0
        </div>
      </footer>
      </div>
      {isMobileView && isSidebarDrawerOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close sidebar"
          onClick={closeMobileSidebar}
        />
      )}
      {bankPartnerModalOpen && (
        <div className="dashboard-modal-overlay" role="dialog" aria-modal="true" onClick={closeBankPartnerModal}>
          <div
            className="dashboard-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <h5 className="mb-0">
                {isEditingBankPartner ? 'Edit Bank Partner' : 'Add Bank Partner'}
              </h5>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                aria-label="Close form"
                onClick={closeBankPartnerModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="dashboard-modal-body">
              {bankPartnerActionError && (
                <div className="alert alert-danger">{bankPartnerActionError}</div>
              )}
              <form onSubmit={submitBankPartnerForm}>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Partner Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="partner_name"
                      value={bankPartnerForm.partner_name}
                      onChange={handleBankPartnerInputChange}
                      placeholder="Enter partner name"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Personal Loan Commission (%)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="prs_loan_comission"
                      value={bankPartnerForm.prs_loan_comission}
                      onChange={handleBankPartnerInputChange}
                      placeholder="e.g. 2"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Business Loan Commission (%)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="bus_loan_comission"
                      value={bankPartnerForm.bus_loan_comission}
                      onChange={handleBankPartnerInputChange}
                      placeholder="e.g. 1.5"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Partner Link</label>
                    <input
                      type="text"
                      className="form-control"
                      name="link"
                      value={bankPartnerForm.link}
                      onChange={handleBankPartnerInputChange}
                      placeholder="https://partner-link.com"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Logo Path</label>
                    <input
                      type="text"
                      className="form-control"
                      name="logo"
                      value={bankPartnerForm.logo}
                      onChange={handleBankPartnerInputChange}
                      placeholder="bank/logo.png"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={bankPartnerForm.status}
                      onChange={handleBankPartnerInputChange}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Sort Order</label>
                    <input
                      type="number"
                      className="form-control"
                      name="sortorder"
                      value={bankPartnerForm.sortorder}
                      onChange={handleBankPartnerInputChange}
                      min="0"
                    />
                  </div>
                </div>
                <div className="dashboard-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={closeBankPartnerModal}
                    disabled={bankPartnerActionLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={bankPartnerActionLoading}
                  >
                    {bankPartnerActionLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        {isEditingBankPartner ? 'Update Partner' : 'Create Partner'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {cityModalOpen && (
        <div className="dashboard-modal-overlay" role="dialog" aria-modal="true" onClick={closeCityModal}>
          <div
            className="dashboard-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <h5 className="mb-0">
                {isEditingCity ? 'Edit City' : 'Add City'}
              </h5>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                aria-label="Close form"
                onClick={closeCityModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="dashboard-modal-body">
              {cityActionError && (
                <div className="alert alert-danger">{cityActionError}</div>
              )}
              <form onSubmit={submitCityForm}>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">City Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="city_name"
                      value={cityForm.city_name}
                      onChange={handleCityInputChange}
                      placeholder="Enter city name"
                      required
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">State<span className="text-danger">*</span></label>
                    <select
                      className="form-control"
                      name="state_id"
                      value={cityForm.state_id}
                      onChange={handleCityInputChange}
                      required
                    >
                      <option value="">Select a state</option>
                      {states.map((state) => (
                        <option key={state.id} value={state.id}>
                          {state.state_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={cityForm.status}
                      onChange={handleCityInputChange}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="dashboard-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={closeCityModal}
                    disabled={cityActionLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={cityActionLoading}
                  >
                    {cityActionLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        {isEditingCity ? 'Update City' : 'Create City'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {stateModalOpen && (
        <div className="dashboard-modal-overlay" role="dialog" aria-modal="true" onClick={closeStateModal}>
          <div
            className="dashboard-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <h5 className="mb-0">
                {isEditingState ? 'Edit State' : 'Add State'}
              </h5>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                aria-label="Close form"
                onClick={closeStateModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="dashboard-modal-body">
              {stateActionError && (
                <div className="alert alert-danger">{stateActionError}</div>
              )}
              <form onSubmit={submitStateForm}>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">State Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="state_name"
                      value={stateForm.state_name}
                      onChange={handleStateInputChange}
                      placeholder="Enter state name"
                      required
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">State Code</label>
                    <input
                      type="text"
                      className="form-control"
                      name="state_code"
                      value={stateForm.state_code}
                      onChange={handleStateInputChange}
                      placeholder="e.g. MH"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={stateForm.status}
                      onChange={handleStateInputChange}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Sort Order</label>
                    <input
                      type="number"
                      className="form-control"
                      name="sortorder"
                      value={stateForm.sortorder}
                      onChange={handleStateInputChange}
                      min="0"
                    />
                  </div>
                </div>
                <div className="dashboard-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={closeStateModal}
                    disabled={stateActionLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={stateActionLoading}
                  >
                    {stateActionLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        {isEditingState ? 'Update State' : 'Create State'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {userModalOpen && (
        <div className="dashboard-modal-overlay" role="dialog" aria-modal="true" onClick={closeUserModal}>
          <div
            className="dashboard-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <h5 className="mb-0">
                {isEditingUser ? 'Edit User' : 'Add User'}
              </h5>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                aria-label="Close form"
                onClick={closeUserModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="dashboard-modal-body">
              {userActionError && (
                <div className="alert alert-danger">{userActionError}</div>
              )}
              <form onSubmit={submitUserForm}>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label">First Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="fname"
                      value={userForm.fname}
                      onChange={handleUserInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Middle Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="mname"
                      value={userForm.mname}
                      onChange={handleUserInputChange}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Last Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="lname"
                      value={userForm.lname}
                      onChange={handleUserInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email<span className="text-danger">*</span></label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={userForm.email}
                      onChange={handleUserInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      name="contact_no"
                      value={userForm.contact_no}
                      onChange={handleUserInputChange}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Gender</label>
                    <select
                      className="form-control"
                      name="gender"
                      value={userForm.gender}
                      onChange={handleUserInputChange}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">User Type</label>
                    <select
                      className="form-control"
                      name="user_type"
                      value={userForm.user_type}
                      onChange={handleUserInputChange}
                    >
                      <option value="">Select type</option>
                      {userTypes.map((type) => (
                        <option key={type.id} value={type.type_name}>
                          {type.type_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">User Role</label>
                    <select
                      className="form-control"
                      name="user_role"
                      value={userForm.user_role}
                      onChange={handleUserInputChange}
                    >
                      <option value="">Select role</option>
                      {userRoles.map((role) => (
                        <option key={role.id} value={role.role_name}>
                          {role.role_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={userForm.status}
                      onChange={handleUserInputChange}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="dashboard-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={closeUserModal}
                    disabled={userActionLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={userActionLoading}
                  >
                    {userActionLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        {isEditingUser ? 'Update User' : 'Create User'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {userRoleModalOpen && (
        <div className="dashboard-modal-overlay" role="dialog" aria-modal="true" onClick={closeUserRoleModal}>
          <div
            className="dashboard-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <h5 className="mb-0">
                {isEditingUserRole ? 'Edit User Role' : 'Add User Role'}
              </h5>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                aria-label="Close form"
                onClick={closeUserRoleModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="dashboard-modal-body">
              {userRoleActionError && (
                <div className="alert alert-danger">{userRoleActionError}</div>
              )}
              <form onSubmit={submitUserRoleForm}>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Role Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="role_name"
                      value={userRoleForm.role_name}
                      onChange={handleUserRoleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={userRoleForm.status}
                      onChange={handleUserRoleInputChange}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="dashboard-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={closeUserRoleModal}
                    disabled={userRoleActionLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={userRoleActionLoading}
                  >
                    {userRoleActionLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        {isEditingUserRole ? 'Update Role' : 'Create Role'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {userTypeModalOpen && (
        <div className="dashboard-modal-overlay" role="dialog" aria-modal="true" onClick={closeUserTypeModal}>
          <div
            className="dashboard-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <h5 className="mb-0">
                {isEditingUserType ? 'Edit User Type' : 'Add User Type'}
              </h5>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                aria-label="Close form"
                onClick={closeUserTypeModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="dashboard-modal-body">
              {userTypeActionError && (
                <div className="alert alert-danger">{userTypeActionError}</div>
              )}
              <form onSubmit={submitUserTypeForm}>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Type Name<span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="type_name"
                      value={userTypeForm.type_name}
                      onChange={handleUserTypeInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={userTypeForm.status}
                      onChange={handleUserTypeInputChange}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="dashboard-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={closeUserTypeModal}
                    disabled={userTypeActionLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={userTypeActionLoading}
                  >
                    {userTypeActionLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        {isEditingUserType ? 'Update Type' : 'Create Type'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
