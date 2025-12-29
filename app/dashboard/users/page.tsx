"use client"

import { useState, useEffect, useCallback } from "react"
import { Users, Search, Shield, ShieldOff, Mail, Calendar, User, ChevronLeft, ChevronRight } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/hooks"

interface UserData {
  id: string
  email: string
  full_name: string
  role: string
  created_at: string
}

interface UserStats {
  total: number
  admins: number
  customers: number
}

const ITEMS_PER_PAGE = 10

export default function UsersPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState<UserData[]>([])
  const [loading, setLoading] = useState(true)
  const [pageLoading, setPageLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)

  // Stats (cached separately with count queries)
  const [stats, setStats] = useState<UserStats>({ total: 0, admins: 0, customers: 0 })

  const isAdmin = user?.role === "admin"
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  // Fetch stats using count queries (only once on mount)
  const fetchStats = useCallback(async () => {
    const [totalResult, adminResult, customerResult] = await Promise.all([
      supabase.from("users").select("id", { count: "exact", head: true }),
      supabase.from("users").select("id", { count: "exact", head: true }).eq("role", "admin"),
      supabase.from("users").select("id", { count: "exact", head: true }).eq("role", "customer"),
    ])

    setStats({
      total: totalResult.count || 0,
      admins: adminResult.count || 0,
      customers: customerResult.count || 0,
    })
  }, [])

  // Fetch paginated users
  const fetchUsers = useCallback(async () => {
    setPageLoading(true)

    const from = (currentPage - 1) * ITEMS_PER_PAGE
    const to = from + ITEMS_PER_PAGE - 1

    // Build count query
    let countQuery = supabase.from("users").select("id", { count: "exact", head: true })
    if (roleFilter !== "all") {
      countQuery = countQuery.eq("role", roleFilter)
    }

    // Build data query - only fetch needed fields
    let dataQuery = supabase
      .from("users")
      .select("id, email, full_name, role, created_at")
      .order("created_at", { ascending: false })
      .range(from, to)

    if (roleFilter !== "all") {
      dataQuery = dataQuery.eq("role", roleFilter)
    }

    const [countResult, dataResult] = await Promise.all([countQuery, dataQuery])

    setTotalCount(countResult.count || 0)
    if (dataResult.data) {
      setUsers(dataResult.data as UserData[])
    }
    setLoading(false)
    setPageLoading(false)
  }, [currentPage, roleFilter])

  useEffect(() => {
    if (isAdmin) {
      fetchStats()
    }
  }, [isAdmin, fetchStats])

  useEffect(() => {
    if (isAdmin) {
      fetchUsers()
    }
  }, [isAdmin, fetchUsers])

  // Reset to page 1 when filter changes
  useEffect(() => {
    setCurrentPage(1)
  }, [roleFilter])

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  const toggleUserRole = async (userId: string, currentRole: string) => {
    if (userId === user?.id) {
      alert("You cannot change your own role")
      return
    }

    const newRole = currentRole === "admin" ? "customer" : "admin"

    const { error } = await supabase
      .from("users")
      .update({ role: newRole })
      .eq("id", userId)

    if (error) {
      console.error("Error updating user role:", error)
      alert(`Error: ${error.message}`)
    } else {
      setUsers(users.map((u) =>
        u.id === userId ? { ...u, role: newRole } : u
      ))
      alert(`User role updated to ${newRole}`)
    }
  }

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === "all" || u.role === roleFilter
    return matchesSearch && matchesRole
  })

  if (!isAdmin) {
    return (
      <div className="text-center py-8 md:py-12">
        <Users className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
        <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">Access Denied</h2>
        <p className="text-sm text-muted-foreground">You need admin access to view users.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">Users</h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Manage user accounts and permissions</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 md:px-4 py-2 pl-9 md:pl-10 text-sm bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-3 md:px-4 py-2 text-sm bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
        </select>
      </div>

      {/* Stats - Using cached count queries */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        <div className="bg-card border border-border rounded-lg p-3 md:p-4">
          <div className="w-9 h-9 md:w-10 md:h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
            <Users className="w-4 h-4 md:w-5 md:h-5 text-purple-500" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-foreground">{stats.total}</p>
          <p className="text-xs md:text-sm text-muted-foreground">Total Users</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 md:p-4">
          <div className="w-9 h-9 md:w-10 md:h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
            <Shield className="w-4 h-4 md:w-5 md:h-5 text-accent" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-foreground">{stats.admins}</p>
          <p className="text-xs md:text-sm text-muted-foreground">Admins</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 md:p-4 col-span-2 md:col-span-1">
          <div className="w-9 h-9 md:w-10 md:h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
            <User className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-foreground">{stats.customers}</p>
          <p className="text-xs md:text-sm text-muted-foreground">Customers</p>
        </div>
      </div>

      {/* Users Table */}
      {loading || pageLoading ? (
        <div className="flex flex-col items-center justify-center py-8 md:py-12">
          <div className="w-6 h-6 md:w-8 md:h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-muted-foreground mt-3">Loading users...</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-8 md:py-12 bg-card border border-border rounded-lg">
          <Users className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
          <h3 className="text-base md:text-lg font-medium text-foreground mb-1 md:mb-2">No users found</h3>
          <p className="text-sm text-muted-foreground">Try adjusting your search or filter</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">User</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hidden md:table-cell">Email</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Role</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hidden sm:table-cell">Joined</th>
                  <th className="text-right px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.map((userData) => (
                  <tr key={userData.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs md:text-sm font-bold flex-shrink-0">
                          {userData.full_name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs md:text-sm font-medium text-foreground truncate max-w-[100px] md:max-w-[150px]">{userData.full_name || "Unknown"}</p>
                          {userData.id === user?.id && (
                            <span className="text-[10px] md:text-xs text-accent">(You)</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 hidden md:table-cell">
                      <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0" />
                        <span className="truncate max-w-[150px]">{userData.email}</span>
                      </div>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded-full capitalize ${
                          userData.role === "admin"
                            ? "bg-accent/10 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {userData.role === "admin" ? (
                          <Shield className="w-3 h-3" />
                        ) : (
                          <User className="w-3 h-3" />
                        )}
                        <span className="hidden sm:inline">{userData.role}</span>
                      </span>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 hidden sm:table-cell">
                      <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0" />
                        {new Date(userData.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <div className="flex items-center justify-end">
                        {userData.id !== user?.id ? (
                          <button
                            onClick={() => toggleUserRole(userData.id, userData.role)}
                            className={`flex items-center gap-1 px-2 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs font-medium rounded-lg border transition-colors ${
                              userData.role === "admin"
                                ? "border-red-500/30 text-red-500 bg-red-500/10 hover:bg-red-500/20"
                                : "border-green-500/30 text-green-500 bg-green-500/10 hover:bg-green-500/20"
                            }`}
                            title={userData.role === "admin" ? "Remove admin" : "Make admin"}
                          >
                            {userData.role === "admin" ? (
                              <>
                                <ShieldOff className="w-3 h-3 md:w-4 md:h-4" />
                                <span className="hidden sm:inline">Remove</span>
                              </>
                            ) : (
                              <>
                                <Shield className="w-3 h-3 md:w-4 md:h-4" />
                                <span className="hidden sm:inline">Make Admin</span>
                              </>
                            )}
                          </button>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalCount > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 md:px-6 py-3 md:py-4 border-t border-border">
              <p className="text-xs md:text-sm text-muted-foreground">
                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of {totalCount} users
              </p>
              {totalPages > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let page: number
                    if (totalPages <= 5) {
                      page = i + 1
                    } else if (currentPage <= 3) {
                      page = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      page = totalPages - 4 + i
                    } else {
                      page = currentPage - 2 + i
                    }
                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`min-w-[32px] md:min-w-[36px] h-8 md:h-9 text-xs md:text-sm font-medium rounded-lg transition-colors ${
                          page === currentPage
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  })}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
