import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useSlides } from '../contexts/SlidesContext';
import { useToast } from '../components/common/Toast';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import './Editor.css';

const Editor = () => {
  const navigate = useNavigate();
  const { slides, config, loading, saveSlides, currentEditingIndex, setCurrentEditingIndex, updateSlide, addSlide, deleteSlide, reorderSlides } = useSlides();
  const { showToast } = useToast();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handlePreview = () => {
    navigate('/');
  };

  const handleSave = async () => {
    try {
      await saveSlides();
      showToast('Slides salvos com sucesso!', 'success');
    } catch (error) {
      showToast('Erro ao salvar slides', 'error');
    }
  };

  const handleSelectSlide = (index) => {
    setCurrentEditingIndex(index);
  };

  const handleUpdateField = (field, value) => {
    updateSlide(currentEditingIndex, { [field]: value });
  };

  const handleUpdateContent = (index, value) => {
    const newContent = [...currentSlide.content];
    newContent[index] = value;
    updateSlide(currentEditingIndex, { content: newContent });
  };

  const handleAddContentItem = () => {
    const newContent = [...(currentSlide.content || []), 'Novo item'];
    updateSlide(currentEditingIndex, { content: newContent });
  };

  const handleRemoveContentItem = (index) => {
    const newContent = currentSlide.content.filter((_, i) => i !== index);
    updateSlide(currentEditingIndex, { content: newContent });
  };

  const handleAddSlide = () => {
    addSlide({
      type: 'content',
      title: 'Novo Slide',
      subtitle: '',
      content: ['Item 1'],
    });
    showToast('Slide adicionado!', 'success');
  };

  const handleDeleteSlide = () => {
    deleteSlide(currentEditingIndex);
    setShowDeleteModal(false);
    showToast('Slide removido!', 'success');
  };

  const handleMoveSlideUp = () => {
    if (currentEditingIndex > 0) {
      reorderSlides(currentEditingIndex, currentEditingIndex - 1);
      setCurrentEditingIndex(currentEditingIndex - 1);
    }
  };

  const handleMoveSlideDown = () => {
    if (currentEditingIndex < slides.length - 1) {
      reorderSlides(currentEditingIndex, currentEditingIndex + 1);
      setCurrentEditingIndex(currentEditingIndex + 1);
    }
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;

    if (sourceIndex === destinationIndex) return;

    reorderSlides(sourceIndex, destinationIndex);

    // Atualizar o índice de edição se necessário
    if (currentEditingIndex === sourceIndex) {
      setCurrentEditingIndex(destinationIndex);
    } else if (sourceIndex < currentEditingIndex && destinationIndex >= currentEditingIndex) {
      setCurrentEditingIndex(currentEditingIndex - 1);
    } else if (sourceIndex > currentEditingIndex && destinationIndex <= currentEditingIndex) {
      setCurrentEditingIndex(currentEditingIndex + 1);
    }
  };

  const currentSlide = slides[currentEditingIndex];

  return (
    <div className="editor">
      <div className="editor__header">
        <div className="editor__logo">
          <img src="/assets/fcamara-logo-laranja.png" alt="FCamara" />
        </div>

        <div className="editor__actions">
          <Button onClick={handlePreview} variant="secondary">
            👁 Visualizar Apresentação
          </Button>
          <Button onClick={handleSave} loading={loading} variant="primary">
            💾 Salvar Alterações
          </Button>
        </div>
      </div>

      <div className="editor__body">
        <div className="editor__sidebar">
          <div className="editor__sidebar-header">
            <h3 className="editor__sidebar-title">Slides ({slides.length})</h3>
            <Button onClick={handleAddSlide} variant="primary" className="editor__add-btn">
              + Novo
            </Button>
          </div>
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="slides-list">
              {(provided, snapshot) => (
                <div
                  className={`editor__slides-list ${snapshot.isDraggingOver ? 'editor__slides-list--dragging' : ''}`}
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >
                  {slides.map((slide, index) => (
                    <Draggable key={`slide-${index}`} draggableId={`slide-${index}`} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`editor__slide-item ${index === currentEditingIndex ? 'editor__slide-item--active' : ''} ${snapshot.isDragging ? 'editor__slide-item--dragging' : ''}`}
                          onClick={() => handleSelectSlide(index)}
                          style={{
                            ...provided.draggableProps.style,
                          }}
                        >
                          <div className="editor__slide-drag-handle">⋮⋮</div>
                          <div className="editor__slide-number">{index + 1}</div>
                          <div className="editor__slide-info">
                            <div className="editor__slide-type">{slide.type}</div>
                            <div className="editor__slide-title">{slide.title}</div>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        <div className="editor__main">
          {currentSlide ? (
            <div className="editor__slide-edit">
              <div className="editor__slide-header">
                <h2>Slide {currentEditingIndex + 1} de {slides.length}</h2>
                <div className="editor__slide-actions">
                  <Button onClick={handleMoveSlideUp} disabled={currentEditingIndex === 0} variant="ghost">
                    ↑
                  </Button>
                  <Button onClick={handleMoveSlideDown} disabled={currentEditingIndex === slides.length - 1} variant="ghost">
                    ↓
                  </Button>
                  <Button onClick={() => setShowDeleteModal(true)} variant="danger" disabled={slides.length === 1}>
                    🗑 Deletar
                  </Button>
                </div>
              </div>

              <div className="editor__form">
                <div className="editor__field">
                  <label className="editor__label">Tipo de Slide</label>
                  <select
                    className="editor__input"
                    value={currentSlide.type}
                    onChange={(e) => handleUpdateField('type', e.target.value)}
                  >
                    <option value="cover">Cover - Capa</option>
                    <option value="content">Content - Conteúdo</option>
                    <option value="long-text">Long Text - Texto Longo</option>
                    <option value="image-center">Image Center - Imagem Central</option>
                    <option value="closing">Closing - Encerramento</option>
                  </select>
                </div>

                <div className="editor__field">
                  <label className="editor__label">Título</label>
                  <input
                    type="text"
                    className="editor__input"
                    value={currentSlide.title || ''}
                    onChange={(e) => handleUpdateField('title', e.target.value)}
                    placeholder="Digite o título do slide"
                  />
                </div>

                <div className="editor__field">
                  <label className="editor__label">Subtítulo</label>
                  <input
                    type="text"
                    className="editor__input"
                    value={currentSlide.subtitle || ''}
                    onChange={(e) => handleUpdateField('subtitle', e.target.value)}
                    placeholder="Digite o subtítulo (opcional)"
                  />
                </div>

                {(currentSlide.type === 'cover' || currentSlide.type === 'content' || currentSlide.type === 'closing') && (
                  <div className="editor__field">
                    <label className="editor__label">Conteúdo (Bullets)</label>
                    <div className="editor__bullets">
                      {(currentSlide.content || []).map((item, idx) => (
                        <div key={idx} className="editor__bullet-item">
                          <input
                            type="text"
                            className="editor__input"
                            value={item}
                            onChange={(e) => handleUpdateContent(idx, e.target.value)}
                            placeholder={`Item ${idx + 1}`}
                          />
                          <Button
                            onClick={() => handleRemoveContentItem(idx)}
                            variant="danger"
                            disabled={(currentSlide.content || []).length === 1}
                          >
                            ✕
                          </Button>
                        </div>
                      ))}
                      <Button onClick={handleAddContentItem} variant="secondary">
                        + Adicionar Item
                      </Button>
                    </div>
                  </div>
                )}

                {currentSlide.type === 'long-text' && (
                  <div className="editor__field">
                    <label className="editor__label">Texto Longo</label>
                    <textarea
                      className="editor__textarea"
                      value={currentSlide.longText || ''}
                      onChange={(e) => handleUpdateField('longText', e.target.value)}
                      placeholder="Digite o texto longo aqui..."
                      rows={8}
                    />
                  </div>
                )}

                {(currentSlide.type === 'content' || currentSlide.type === 'image-center') && (
                  <div className="editor__field">
                    <label className="editor__label">Imagem (Opcional)</label>
                    <input
                      type="text"
                      className="editor__input"
                      value={currentSlide.image?.path || ''}
                      onChange={(e) => handleUpdateField('image', { ...currentSlide.image, path: e.target.value })}
                      placeholder="/assets/exemplo.png"
                    />
                    {currentSlide.type === 'content' && (
                      <>
                        <select
                          className="editor__input"
                          value={currentSlide.image?.position || 'right'}
                          onChange={(e) => handleUpdateField('image', { ...currentSlide.image, position: e.target.value })}
                        >
                          <option value="left">Esquerda</option>
                          <option value="right">Direita</option>
                          <option value="top">Topo</option>
                          <option value="bottom">Rodapé</option>
                        </select>
                        <input
                          type="number"
                          className="editor__input"
                          value={currentSlide.image?.size || 400}
                          onChange={(e) => handleUpdateField('image', { ...currentSlide.image, size: parseInt(e.target.value) })}
                          placeholder="Tamanho (px)"
                          min="50"
                          max="1000"
                        />
                      </>
                    )}
                    {currentSlide.image?.path && (
                      <div className="editor__image-preview">
                        <img src={currentSlide.image.path} alt="Preview" onError={(e) => e.target.style.display = 'none'} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="editor__welcome">
              <h1>Editor de Slides</h1>
              <p>Selecione um slide na lista à esquerda ou adicione um novo slide.</p>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Confirmar Exclusão"
        actions={[
          { label: 'Cancelar', onClick: () => setShowDeleteModal(false), variant: 'secondary' },
          { label: 'Deletar', onClick: handleDeleteSlide, variant: 'danger' },
        ]}
      >
        <p>Tem certeza que deseja deletar o slide "{currentSlide?.title}"?</p>
        <p>Esta ação não pode ser desfeita.</p>
      </Modal>
    </div>
  );
};

export default Editor;
