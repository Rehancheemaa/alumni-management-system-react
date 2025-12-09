import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Button, 
  Card, 
  CardContent, 
  TextField, 
  Typography, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  IconButton, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  TablePagination,
  Paper,
  Snackbar,
  Alert,
  Chip,
  Tooltip
} from '@mui/material';
import { 
  Add as AddIcon, 
  Edit as EditIcon, 
  Delete as DeleteIcon, 
  Search as SearchIcon,
  Visibility as VisibilityIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const ManageNews = () => {
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentNews, setCurrentNews] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Mock data - Replace with API calls in a real application
  useEffect(() => {
    // Simulate API call
    const mockNews = [
      {
        id: 1,
        title: 'Alumni Reunion 2023',
        content: 'Join us for the annual alumni reunion event...',
        image: 'https://via.placeholder.com/300x200',
        author: 'Admin User',
        date: '2023-10-15T10:00:00',
        status: 'published',
        category: 'Event'
      },
      {
        id: 2,
        title: 'New Scholarship Program',
        content: 'We are excited to announce a new scholarship program...',
        image: 'https://via.placeholder.com/300x200',
        author: 'Admin User',
        date: '2023-10-10T14:30:00',
        status: 'draft',
        category: 'Announcement'
      },
      // Add more mock data as needed
    ];
    
    setNews(mockNews);
    setFilteredNews(mockNews);
  }, []);

  useEffect(() => {
    const filtered = news.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredNews(filtered);
    setPage(0);
  }, [searchTerm, news]);

  const handleAddNews = () => {
    setCurrentNews({
      id: null,
      title: '',
      content: '',
      image: '',
      status: 'draft',
      category: ''
    });
    setOpenDialog(true);
  };

  const handleEditNews = (newsItem) => {
    setCurrentNews({ ...newsItem });
    setOpenDialog(true);
  };

  const handleDeleteClick = (newsItem) => {
    setCurrentNews(newsItem);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    // In a real app, make an API call to delete the news
    setNews(news.filter(item => item.id !== currentNews.id));
    setOpenDeleteDialog(false);
    showSnackbar('News deleted successfully', 'success');
  };

  const handleSaveNews = () => {
    if (currentNews.id) {
      // Update existing news
      setNews(news.map(item => 
        item.id === currentNews.id ? currentNews : item
      ));
      showSnackbar('News updated successfully', 'success');
    } else {
      // Add new news
      const newNews = {
        ...currentNews,
        id: Math.max(0, ...news.map(n => n.id)) + 1,
        date: new Date().toISOString(),
        author: 'Admin User' // In a real app, get from auth context
      };
      setNews([...news, newNews]);
      showSnackbar('News added successfully', 'success');
    }
    setOpenDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentNews(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" component="h1">Manage News</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleAddNews}
        >
          Add News
        </Button>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search news by title, content, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  pl: 1,
                },
                '& .MuiOutlinedInput-input': {
                  pl: 1,
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Author</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredNews
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>
                      <Chip 
                        label={item.category} 
                        size="small" 
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={item.status} 
                        size="small" 
                        color={item.status === 'published' ? 'success' : 'default'}
                      />
                    </TableCell>
                    <TableCell>{format(new Date(item.date), 'MMM dd, yyyy')}</TableCell>
                    <TableCell>{item.author}</TableCell>
                    <TableCell align="right">
                      <Tooltip title="View">
                        <IconButton color="primary">
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton 
                          color="primary"
                          onClick={() => handleEditNews(item)}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton 
                          color="error"
                          onClick={() => handleDeleteClick(item)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredNews.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      {/* Add/Edit News Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {currentNews?.id ? 'Edit News' : 'Add New News'}
        </DialogTitle>
        <DialogContent dividers>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={currentNews?.title || ''}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Content"
              name="content"
              value={currentNews?.content || ''}
              onChange={handleInputChange}
              margin="normal"
              multiline
              rows={6}
              required
            />
            <TextField
              fullWidth
              label="Image URL"
              name="image"
              value={currentNews?.image || ''}
              onChange={handleInputChange}
              margin="normal"
            />
            <TextField
              fullWidth
              select
              label="Status"
              name="status"
              value={currentNews?.status || 'draft'}
              onChange={handleInputChange}
              margin="normal"
              SelectProps={{
                native: true,
              }}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </TextField>
            <TextField
              fullWidth
              label="Category"
              name="category"
              value={currentNews?.category || ''}
              onChange={handleInputChange}
              margin="normal"
              required
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleSaveNews} 
            variant="contained" 
            color="primary"
          >
            {currentNews?.id ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{currentNews?.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleDeleteConfirm} 
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ManageNews;