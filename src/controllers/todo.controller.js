const supabase = require('../config/supabase');

exports.createTodo = async (req, res) => {
  const { title } = req.body;
  try {
    const { data, error } = await supabase
      .from('todos')
      .insert([{ title, completed: false, userid: req.user.userId }])
      .select();

    if (error) return res.status(400).json({ error: error.message });
    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getTodos = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('userid', req.user.userId);

    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;
  try {
    const { data: todo } = await supabase
      .from('todos')
      .select('*')
      .eq('id', id).eq('userid', req.user.userId)
      .single();

    if (!todo || todo.userId !== req.user.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { data, error } = await supabase
      .from('todos')
      .update({ title, completed })
      .eq('id', id)
      .select();

    if (error) return res.status(400).json({ error: error.message });
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  try {
    const { data: todo } = await supabase
      .from('todos')
      .select('*')
      eq('id', id).eq('userid', req.user.userId)
      .single();

    if (!todo || todo.userId !== req.user.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);

    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
