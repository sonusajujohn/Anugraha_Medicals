module.exports = (req, res) => {
  res.status(200).json([
    { name: 'Customer A', rating: 5, comment: 'Great service and pricing!' },
    { name: 'Customer B', rating: 5, comment: 'Helpful pharmacist and quick service.' }
  ])
}

