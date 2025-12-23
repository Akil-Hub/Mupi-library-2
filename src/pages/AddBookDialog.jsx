import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AddBookDialog({ trigger, open: controlledOpen, onOpenChange }) {
  const [internalOpen, setInternalOpen] = useState(false)
  
  // Use controlled state if provided, otherwise use internal state
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen
  const setOpen = onOpenChange || setInternalOpen
  const [formData, setFormData] = useState({
    bookName: "",
    subjectCode: "",
    copies: "",
    author: "",
    department: "",
    semester: "",
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (formData.bookName.trim().length < 2) {
      newErrors.bookName = "Book name must be at least 2 characters."
    }

    if (formData.subjectCode.trim().length < 2) {
      newErrors.subjectCode = "Subject code is required."
    }

    const copiesNum = Number(formData.copies)
    if (!formData.copies || isNaN(copiesNum) || copiesNum <= 0) {
      newErrors.copies = "Copies must be a positive number."
    }

    if (formData.author.trim().length < 2) {
      newErrors.author = "Author name must be at least 2 characters."
    }

    if (!formData.department) {
      newErrors.department = "Please select a department."
    }

    if (!formData.semester) {
      newErrors.semester = "Please select a semester."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Form submitted:", formData)
      // TODO: Add your API call here to save the book
      // Example: await addBook(formData)
      
      // Close dialog and reset form
      setOpen(false)
      resetForm()
    }
  }

  const resetForm = () => {
    setFormData({
      bookName: "",
      subjectCode: "",
      copies: "",
      author: "",
      department: "",
      semester: "",
    })
    setErrors({})
  }

  const handleCancel = () => {
    setOpen(false)
    resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && (
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Book</DialogTitle>
          <DialogDescription>
            Fill in the book details below to add it to the library.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="bookName">Book Name</Label>
            <Input
              id="bookName"
              placeholder="Enter book name"
              value={formData.bookName}
              onChange={(e) => handleInputChange("bookName", e.target.value)}
            />
            {errors.bookName && (
              <p className="text-sm text-red-500">{errors.bookName}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subjectCode">Subject Code</Label>
              <Input
                id="subjectCode"
                placeholder="e.g. CS101"
                value={formData.subjectCode}
                onChange={(e) => handleInputChange("subjectCode", e.target.value)}
              />
              {errors.subjectCode && (
                <p className="text-sm text-red-500">{errors.subjectCode}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="copies">Number of Copies</Label>
              <Input
                id="copies"
                type="number"
                placeholder="0"
                value={formData.copies}
                onChange={(e) => handleInputChange("copies", e.target.value)}
              />
              {errors.copies && (
                <p className="text-sm text-red-500">{errors.copies}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="author">Author</Label>
            <Input
              id="author"
              placeholder="Enter author name"
              value={formData.author}
              onChange={(e) => handleInputChange("author", e.target.value)}
            />
            {errors.author && (
              <p className="text-sm text-red-500">{errors.author}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select
                value={formData.department}
                onValueChange={(value) => handleInputChange("department", value)}
              >
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="computer-science">Computer Science</SelectItem>
                  <SelectItem value="electrical">Electrical Engineering</SelectItem>
                  <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                  <SelectItem value="civil">Civil Engineering</SelectItem>
                  <SelectItem value="mathematics">Mathematics</SelectItem>
                  <SelectItem value="physics">Physics</SelectItem>
                </SelectContent>
              </Select>
              {errors.department && (
                <p className="text-sm text-red-500">{errors.department}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Select
                value={formData.semester}
                onValueChange={(value) => handleInputChange("semester", value)}
              >
                <SelectTrigger id="semester">
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1st Semester</SelectItem>
                  <SelectItem value="2">2nd Semester</SelectItem>
                  <SelectItem value="3">3rd Semester</SelectItem>
                  <SelectItem value="4">4th Semester</SelectItem>
                  <SelectItem value="5">5th Semester</SelectItem>
                  <SelectItem value="6">6th Semester</SelectItem>
                  <SelectItem value="7">7th Semester</SelectItem>
                  <SelectItem value="8">8th Semester</SelectItem>
                </SelectContent>
              </Select>
              {errors.semester && (
                <p className="text-sm text-red-500">{errors.semester}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button type="button" className="bg-[#003f5c] hover:bg-[#075980]"  onClick={handleSubmit}>
              Add Book
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}