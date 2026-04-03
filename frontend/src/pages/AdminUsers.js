import React, { useState, useEffect, useContext, useCallback } from "react";
import { FiSearch, FiToggleLeft, FiToggleRight, FiLoader, FiMenu } from "react-icons/fi";
import AdminSidebar from "../components/AdminSidebar";
import { getAllUsers, disableUser, enableUser, updateUserRole } from "../services/userService";
import { NotificationContext } from "../context/NotificationContext";
import "../styles/AdminUsers.css";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [roleLoading, setRoleLoading] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { showNotification } = useContext(NotificationContext);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getAllUsers();
      setUsers(response || []);
    } catch (error) {
      showNotification("Không thể lấy danh sách người dùng", "error");
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  }, [showNotification]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    filterUsers(users, searchTerm, selectedStatus);
  }, [users]);

  const filterUsers = (userList, search, status) => {
    let filtered = userList;

    // Filter by search term
    if (search) {
      filtered = filtered.filter(
        (user) =>
          user.username?.toLowerCase().includes(search.toLowerCase()) ||
          user.email?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by status
    if (status !== "all") {
      filtered = filtered.filter((user) => user.status === status);
    }

    setFilteredUsers(filtered);
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    filterUsers(users, term, selectedStatus);
  };

  const handleStatusFilter = (status) => {
    setSelectedStatus(status);
    filterUsers(users, searchTerm, status);
  };

  const handleDisableUser = async (userId, username) => {
    if (
      window.confirm(
        `Bạn có muốn vô hiệu hóa tài khoản này ? "${username}"? Họ sẽ không thể đăng nhập.`
      )
    ) {
      try {
        setActionLoading(userId);
        await disableUser(userId);
        showNotification(`Tài khoản "${username}" đã bị vô hiệu hóa`, "success");
        fetchUsers();
      } catch (error) {
        showNotification("Không thể vô hiệu hóa người dùng", "error");
      } finally {
        setActionLoading(null);
      }
    }
  };

  const handleEnableUser = async (userId, username) => {
    if (
      window.confirm(
        `Bạn có muốn kích hoạt lại tài khoản "${username}"? Họ sẽ có thể đăng nhập trở lại.`
      )
    ) {
      try {
        setActionLoading(userId);
        await enableUser(userId);
        showNotification(`Tài khoản "${username}" đã được kích hoạt`, "success");
        fetchUsers();
      } catch (error) {
        showNotification("Không thể kích hoạt người dùng", "error");
      } finally {
        setActionLoading(null);
      }
    }
  };

  const handleRoleChange = async (userId, username, newRole) => {
    if (
      window.confirm(
        `Bạn có muốn thay đổi vai trò của "${username}" thành "${newRole === "admin" ? "Admin" : "User"}"?`
      )
    ) {
      try {
        setRoleLoading(userId);
        await updateUserRole(userId, newRole);
        showNotification(`Vai trò của "${username}" đã được cập nhật thành ${newRole === "admin" ? "Admin" : "User"}`, "success");
        fetchUsers();
      } catch (error) {
        const errorMsg = error.response?.data?.message || "Không thể cập nhật vai trò";
        showNotification("❌ " + errorMsg, "error");
      } finally {
        setRoleLoading(null);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="admin-container">
        <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="admin-content">
          <div className="loading-spinner">
            <FiLoader className="spinner-icon" />
            <p>Loading users...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="admin-content">
        <div className="admin-header">
          <button 
            className="menu-btn" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <FiMenu size={24} />
          </button>
          <div className="users-header">
            <h1>Quản lý người dùng</h1>
            <p className="users-subtitle">Quản lý và giám sát tài khoản người dùng</p>
          </div>
        </div>

        {/* Statistics */}
        <div className="users-stats">
          <div className="stat-card">
            <div className="stat-label">Tổng số người dùng</div>
            <div className="stat-value">{users.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Người dùng hoạt động</div>
            <div className="stat-value">
              {users.filter((u) => u.status === "active").length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Người dùng bị vô hiệu hóa</div>
            <div className="stat-value">
              {users.filter((u) => u.status === "disabled").length}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="users-controls">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc email..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>

          <div className="filter-tabs">
            <button
              className={`filter-btn ${selectedStatus === "all" ? "active" : ""}`}
              onClick={() => handleStatusFilter("all")}
            >
              All Users
            </button>
            <button
              className={`filter-btn ${selectedStatus === "active" ? "active" : ""}`}
              onClick={() => handleStatusFilter("active")}
            >
              Active
            </button>
            <button
              className={`filter-btn ${selectedStatus === "disabled" ? "active" : ""}`}
              onClick={() => handleStatusFilter("disabled")}
            >
              Disabled
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="users-table-container">
          {filteredUsers.length > 0 ? (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id} className={`user-row ${user.status}`}>
                    <td className="username-cell">
                      <div className="user-avatar">
                        {user.username?.charAt(0).toUpperCase()}
                      </div>
                      <span>{user.username}</span>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <select 
                        className="role-select"
                        value={user.role} 
                        onChange={(e) => {
                          if (e.target.value !== user.role) {
                            handleRoleChange(user._id, user.username, e.target.value);
                          }
                        }}
                        disabled={roleLoading === user._id}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                      {roleLoading === user._id && <FiLoader className="role-loading" />}
                    </td>
                    <td>
                      <span className={`status-badge ${user.status}`}>
                        {user.status === "active" ? " Active" : " Disabled"}
                      </span>
                    </td>
                    <td>{formatDate(user.createdAt)}</td>
                    <td className="actions-cell">
                      {user.status === "active" ? (
                        <button
                          className="action-btn disable-btn"
                          onClick={() => handleDisableUser(user._id, user.username)}
                          disabled={actionLoading === user._id}
                          title="Disable this account"
                        >
                          {actionLoading === user._id ? (
                            <FiLoader className="loading" />
                          ) : (
                            <FiToggleRight />
                          )}
                        </button>
                      ) : (
                        <button
                          className="action-btn enable-btn"
                          onClick={() => handleEnableUser(user._id, user.username)}
                          disabled={actionLoading === user._id}
                          title="Enable this account"
                        >
                          {actionLoading === user._id ? (
                            <FiLoader className="loading" />
                          ) : (
                            <FiToggleLeft />
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">
              <p>Không tìm thấy người dùng nào</p>
              <p className="empty-hint">Thử điều chỉnh bộ lọc tìm kiếm của bạn</p>
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="users-footer">
          <p>
            Showing {filteredUsers.length} of {users.length} users
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
