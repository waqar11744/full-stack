"use client"

import { useState, useEffect } from "react"
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth, updatePassword } from "@/lib/hooks"

export default function SettingsPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile")

  // Profile state
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileMessage, setProfileMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Password state
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    if (user) {
      setName(user.name || "")
      setEmail(user.email || "")
    }
  }, [user])

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileLoading(true)
    setProfileMessage(null)

    // Update name in users table
    const { error: dbError } = await supabase
      .from("users")
      .update({ full_name: name })
      .eq("id", user?.id)

    // Update name in auth metadata
    const { error: authError } = await supabase.auth.updateUser({
      data: { name },
    })

    if (dbError || authError) {
      setProfileMessage({ type: "error", text: "Failed to update profile" })
    } else {
      setProfileMessage({ type: "success", text: "Profile updated successfully" })
    }

    setProfileLoading(false)
  }

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordLoading(true)
    setPasswordMessage(null)

    if (newPassword.length < 6) {
      setPasswordMessage({ type: "error", text: "Password must be at least 6 characters" })
      setPasswordLoading(false)
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: "error", text: "Passwords do not match" })
      setPasswordLoading(false)
      return
    }

    const { error } = await updatePassword(newPassword)

    if (error) {
      setPasswordMessage({ type: "error", text: error.message })
    } else {
      setPasswordMessage({ type: "success", text: "Password updated successfully" })
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
    }

    setPasswordLoading(false)
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Manage your account settings</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 md:gap-2">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-3 md:px-4 py-1.5 md:py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === "profile"
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:bg-muted"
          }`}
        >
          Profile
        </button>
        <button
          onClick={() => setActiveTab("password")}
          className={`px-3 md:px-4 py-1.5 md:py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === "password"
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:bg-muted"
          }`}
        >
          Password
        </button>
      </div>

      {/* Content */}
      <div className="max-w-xl">
        {activeTab === "profile" && (
          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <h2 className="text-sm md:text-lg font-semibold text-foreground mb-3 md:mb-4">Profile Information</h2>

            {profileMessage && (
              <div
                className={`flex items-center gap-2 px-3 md:px-4 py-2 md:py-3 rounded-lg mb-3 md:mb-4 text-sm ${
                  profileMessage.type === "success"
                    ? "bg-green-500/10 text-green-500"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                {profileMessage.type === "success" ? (
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                )}
                {profileMessage.text}
              </div>
            )}

            <form onSubmit={handleProfileUpdate} className="space-y-3 md:space-y-4">
              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 md:px-4 py-2 md:py-2.5 pl-9 md:pl-10 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="Enter your name"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full px-3 md:px-4 py-2 md:py-2.5 pl-9 md:pl-10 text-sm bg-muted border border-border rounded-lg text-muted-foreground cursor-not-allowed"
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                </div>
                <p className="text-[10px] md:text-xs text-muted-foreground mt-1">
                  Email cannot be changed
                </p>
              </div>

              <button
                type="submit"
                disabled={profileLoading}
                className="w-full py-2 md:py-2.5 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
              >
                {profileLoading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        )}

        {activeTab === "password" && (
          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <h2 className="text-sm md:text-lg font-semibold text-foreground mb-3 md:mb-4">Change Password</h2>

            {passwordMessage && (
              <div
                className={`flex items-center gap-2 px-3 md:px-4 py-2 md:py-3 rounded-lg mb-3 md:mb-4 text-sm ${
                  passwordMessage.type === "success"
                    ? "bg-green-500/10 text-green-500"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                {passwordMessage.type === "success" ? (
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                )}
                {passwordMessage.text}
              </div>
            )}

            <form onSubmit={handlePasswordUpdate} className="space-y-3 md:space-y-4">
              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 md:px-4 py-2 md:py-2.5 pl-9 md:pl-10 pr-9 md:pr-10 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="Enter new password"
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 md:px-4 py-2 md:py-2.5 pl-9 md:pl-10 pr-9 md:pr-10 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="Confirm new password"
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={passwordLoading}
                className="w-full py-2 md:py-2.5 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
              >
                {passwordLoading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
