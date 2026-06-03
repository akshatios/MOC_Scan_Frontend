import { useState, useEffect, useRef } from 'react';
import { editTask, getCourses, getSubjects, getSchemaPages } from '../../services/authService';
import toast from 'react-hot-toast';

export default function EditTaskModal({ isOpen, onClose, task }) {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [courses, setCourses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loadingSubjects, setLoadingSubjects] = useState(false);
  const [loadingPages, setLoadingPages] = useState(false);
  const initialForm = useRef({});

  // Load courses + prefill form together so classId is available when subjects load
  useEffect(() => {
    if (!isOpen || !task) return;

    const classId =
      task.classId || task.class_id ||
      (typeof task.class === 'string' ? task.class : task.class?._id) || '';

    const subjectId =
      task.subjectId || task.subject_id ||
      (typeof task.subject === 'string' ? task.subject : task.subject?._id) || '';

    const filled = {
      taskName:     task.task_name    || task.taskName    || '',
      description:  task.description  || '',
      documentType: task.type         || '',
      pages:        task.noOfbooklet  || task.page        || '',
      save:         task.save         || '',
      bookletCode:  task.booklet_code || task.bookletCode || '',
      format:       task.formate      || '',
      bitDepth:     task.bit_size     || task.bitDepth    || task.bitSize || task.bit_depth || '',
      colorMode:    task.color_mode   || task.colorMode   || '',
      deskew:       task.deskew === true ? 'yes' : task.deskew === false ? 'no' : task.deskew || '',
      crop:         task.crop === true ? 'true' : task.crop === false ? 'false' : task.crop || '',
      dpi:          task.dpi          || '',
      resolution:   task.resolution   || '',
      deadline:     task.deadline ? task.deadline.split('T')[0] : '',
      class:        classId,
      classCode:    task.classCode    || '',
      subject:      subjectId,
      subjectCode:  task.subjectCode  || '',
      noOfPages:    task.noOfPages    || '',
      schemaId:     task.schemaId     || '',
    };

    setForm(filled);
    initialForm.current = filled;
    setErrors({});
    setApiError('');

    // fetch courses, then subjects if classId exists
    getCourses()
      .then((res) => {
        setCourses(res.data || []);
        if (classId) {
          setLoadingSubjects(true);
          return getSubjects(classId)
            .then((r) => setSubjects(r.data || []))
            .catch(() => setSubjects([]))
            .finally(() => setLoadingSubjects(false));
        }
      })
      .catch(() => setCourses([]));
  }, [isOpen, task]);

  if (!isOpen) return null;

  const handleClassChange = async (e) => {
    const classId = e.target.value;
    const selected = courses.find((c) => c._id === classId);
    setForm((p) => ({ ...p, class: classId, classCode: selected?.classCode ?? '', subject: '', subjectCode: '', noOfPages: '', schemaId: '' }));
    setSubjects([]);
    if (!classId) return;
    try {
      setLoadingSubjects(true);
      const res = await getSubjects(classId);
      setSubjects(res.data || []);
    } catch {
      setSubjects([]);
    } finally {
      setLoadingSubjects(false);
    }
  };

  const handleSubjectChange = async (e) => {
    const subjectId = e.target.value;
    const selected = subjects.find((s) => s._id === subjectId);
    setForm((p) => ({ ...p, subject: subjectId, subjectCode: selected?.code ?? '', noOfPages: '', schemaId: '' }));
    if (!subjectId) return;
    try {
      setLoadingPages(true);
      const res = await getSchemaPages(subjectId);
      setForm((p) => ({
        ...p,
        subject: subjectId,
        subjectCode: selected?.code ?? '',
        noOfPages: String(res.data?.numberOfPage ?? ''),
        schemaId: res.data?.schemaId ?? '',
      }));
    } catch {
      setForm((p) => ({ ...p, noOfPages: '', schemaId: '' }));
    } finally {
      setLoadingPages(false);
    }
  };

  const change = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.taskName?.trim())    e.taskName     = 'Task Name is required';
    if (!form.description?.trim()) e.description  = 'Description is required';
    if (!form.documentType)        e.documentType = 'Document Type is required';
    if (!form.pages || Number(form.pages) <= 0) e.noOfbooklet = 'No. of Booklet must be greater than 0';
    if (!form.save)                e.save         = 'Save is required';
    if (!form.bookletCode)         e.bookletCode  = 'Booklet Code is required';
    if (!form.format)              e.format       = 'Format is required';
    if (!form.deadline)            e.deadline     = 'Deadline is required';
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    const hasChanged = Object.keys(form).some(
      (key) => String(form[key]) !== String(initialForm.current[key])
    );
    if (!hasChanged) return toast.error('Please update at least one field before saving.');

    try {
      setLoading(true);
      setApiError('');
      await editTask(task._id, {
        task_name:    form.taskName,
        description:  form.description,
        type:         form.documentType,
        noOfbooklet:  Number(form.pages),
        save:         form.save,
        booklet_code: String(form.bookletCode),
        formate:      form.format,
        bit_size:     form.bitDepth,
        color_mode:   form.colorMode,
        deskew:       form.deskew === 'yes',
        crop:         form.crop === 'true',
        dpi:          Number(form.dpi) || 0,
        resolution:   form.resolution,
        classCode:    form.classCode,
        subjectCode:  form.subjectCode,
        noOfPages:    form.noOfPages,
        deadline:     new Date(form.deadline).toISOString(),
      });
      onClose(true);
    } catch (err) {
      const d = err?.response?.data;
      const msg = d?.message || d?.error || d?.msg || (typeof d?.detail === 'string' ? d.detail : d?.detail?.msg) || 'Failed to update task. Please try again.';
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (field) =>
    `w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${
      errors[field] ? 'border-red-400' : 'border-slate-200'
    }`;

  const Err = ({ field }) =>
    errors[field] ? <p className="text-[11px] text-red-500 mt-1">{errors[field]}</p> : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
      <div className="bg-white w-full max-w-[650px] rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6">
          <h2 className="text-xl font-bold text-slate-800">Edit Task</h2>
          <button onClick={() => onClose(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <div className="px-8 pb-8 space-y-5 max-h-[75vh] overflow-y-auto">

          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-slate-700">Task Name</label>
            <input name="taskName" value={form.taskName} onChange={change} type="text"
              placeholder="e.g. Q1 Invoice Processing" className={inputCls('taskName')} />
            <Err field="taskName" />
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-slate-700">Description</label>
            <textarea name="description" value={form.description} onChange={change} rows="3"
              placeholder="Describe the scanning requirements..."
              className={`${inputCls('description')} resize-none`} />
            <Err field="description" />
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Class</label>
              <select name="class" value={form.class} onChange={handleClassChange}
                className={`${inputCls('class')} appearance-none text-slate-600`}>
                <option value="">Select class</option>
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>{c.className}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Subject</label>
              <select name="subject" value={form.subject} onChange={handleSubjectChange}
                disabled={!form.class || loadingSubjects}
                className={`${inputCls('subject')} appearance-none text-slate-600 disabled:opacity-50`}>
                <option value="">{loadingSubjects ? 'Loading...' : 'Select subject'}</option>
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">No. of Pages</label>
              <input name="noOfPages" value={loadingPages ? 'Loading...' : form.noOfPages}
                readOnly placeholder="Auto-filled from subject"
                className={`${inputCls('noOfPages')} bg-slate-100 cursor-not-allowed text-slate-500`} />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">No. of Booklet</label>
              <input name="pages" value={form.pages} onChange={change} type="number" min="1" placeholder="No. of Booklet"
                onKeyDown={(e) => ['-', '+', 'e', 'E'].includes(e.key) && e.preventDefault()}
                className={inputCls('noOfbooklet')} />
              <Err field="noOfbooklet" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Document Type</label>
              <select name="documentType" value={form.documentType} onChange={change}
                className={`${inputCls('documentType')} appearance-none text-slate-600`}>
                <option value="">Select type</option>
                <option value="double_page">Double Page</option>
                <option value="single_page">Single Page</option>
              </select>
              <Err field="documentType" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Save</label>
              <select name="save" value={form.save} onChange={change}
                className={`${inputCls('save')} appearance-none text-slate-600`}>
                <option value="">Select</option>
                <option value="local">Local</option>
                <option value="cloud">Cloud</option>
              </select>
              <Err field="save" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Subject Code</label>
              <input name="subjectCode" value={form.subjectCode} readOnly placeholder="Auto-filled from subject"
                className={`${inputCls('subjectCode')} bg-slate-100 cursor-not-allowed text-slate-500`} />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Booklet Code</label>
              <input name="bookletCode" value={form.bookletCode} onChange={change} type="text"
                placeholder="Booklet code" className={inputCls('bookletCode')} />
              <Err field="bookletCode" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Format</label>
              <select name="format" value={form.format} onChange={change}
                className={`${inputCls('format')} appearance-none text-slate-600`}>
                <option value="">Select type</option>
                <option value="png">.png</option>
                <option value="jpg">.jpg</option>
                <option value="pdf">.pdf</option>
                <option value="tiff">.tiff</option>
                <option value="multi-tiff">multi‑TIFF</option>
                <option value="bmp">.bmp</option>
              </select>
              <Err field="format" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Bit size / bit depth</label>
              <select name="bitDepth" value={form.bitDepth} onChange={change}
                className={`${inputCls('bitDepth')} appearance-none text-slate-600`}>
                <option value="">Select type</option>
                <option value="1‑bit_binary">1‑bit binary</option>
                <option value="8‑bit grayscale">8‑bit grayscale</option>
                <option value="24‑bit RGB">24‑bit RGB</option>
                <option value="32‑bit RGB + alpha">32‑bit RGB + alpha</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Color mode</label>
              <select name="colorMode" value={form.colorMode} onChange={change}
                className={`${inputCls('colorMode')} appearance-none text-slate-600`}>
                <option value="">Select type</option>
                <option value="normal">Normal</option>
                <option value="grayscale">Grayscale</option>
                <option value="white & black">White &amp; Black</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Deskew</label>
              <select name="deskew" value={form.deskew} onChange={change}
                className={`${inputCls('deskew')} appearance-none text-slate-600`}>
                <option value="">Select type</option>
                <option value="yes">True</option>
                <option value="no">False</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Crop</label>
              <select name="crop" value={form.crop} onChange={change}
                className={`${inputCls('crop')} appearance-none text-slate-600`}>
                <option value="">Select type</option>
                <option value="true">True</option>
                <option value="false">False</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">DPI</label>
              <input name="dpi" value={form.dpi} onChange={change} type="number" min="1" placeholder="e.g. 300"
                onKeyDown={(e) => ['-', '+', 'e', 'E'].includes(e.key) && e.preventDefault()}
                className={inputCls('dpi')} />
              <Err field="dpi" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Resolution</label>
              <input name="resolution" value={form.resolution} onChange={change} type="text"
                placeholder="e.g. 1920x1080" className={inputCls('resolution')} />
              <Err field="resolution" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Deadline</label>
              <input name="deadline" value={form.deadline} onChange={change} type="date"
                min={new Date().toISOString().split('T')[0]}
                onKeyDown={(e) => e.preventDefault()}
                className={`${inputCls('deadline')} text-slate-500`} />
              <Err field="deadline" />
            </div>

          </div>

          {apiError && <p className="text-[12px] text-red-500">{apiError}</p>}

          <div className="pt-4">
            <button onClick={handleSave} disabled={loading}
              className="w-full px-4 py-3 bg-[#3d5af1] text-white font-bold rounded-lg hover:bg-[#3249d6] shadow-lg shadow-indigo-200 transition-all disabled:opacity-60">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
